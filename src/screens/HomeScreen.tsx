import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { StatusBar } from 'expo-status-bar';
import type { CampaignId, HomepageBlock } from '../types';
import { handleAction } from '../actions/dispatcher';
import { mergePayload } from '../campaigns/mergePayload';
import { prefetchOverlay } from '../campaigns/mediaCache';
import { CampaignSwitcher } from '../components/campaign/CampaignSwitcher';
import { CartPanel } from '../components/cart/CartPanel';
import { FullScreenOverlay } from '../components/overlay/FullScreenOverlay';
import { BottomTabBar, type AppTabId } from '../components/navigation/BottomTabBar';
import { PageLoader } from '../components/ui/Skeleton';
import { BlockErrorBoundary } from '../registry/BlockErrorBoundary';
import { BlockRenderer } from '../registry/BlockRenderer';
import { registerAllBlocks } from '../registry/registerBlocks';
import { ProfileTabScreen } from './ProfileTabScreen';
import { useCartTotal } from '../store/cartStore';
import { ThemeProvider, useTheme } from '../theme/ThemeProvider';
import { blockKeyExtractor } from '../utils/keyExtractor';
import { sanitizeBlocks } from '../utils/safeParse';
import { registerProductsFromBlocks } from '../utils/productCatalog';
import { spacing, typography } from '../theme/tokens';

registerAllBlocks();

export function HomeScreen() {
  const [campaignId, setCampaignId] = useState<CampaignId | null>(null);
  const [ready, setReady] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTabId>('home');

  const { payload, overlay, showConfetti } = useMemo(
    () => mergePayload(campaignId),
    [campaignId],
  );

  const blocks = useMemo(
    () => sanitizeBlocks(payload.blocks as HomepageBlock[]),
    [payload.blocks],
  );

  useEffect(() => {
    registerProductsFromBlocks(blocks);
  }, [blocks]);

  useEffect(() => {
    prefetchOverlay(overlay);
  }, [overlay]);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return <PageLoader />;

  return (
    <ThemeProvider theme={payload.theme}>
      <HomeScreenContent
        blocks={blocks}
        overlay={overlay}
        showConfetti={showConfetti}
        campaignId={campaignId}
        onSelectCampaign={setCampaignId}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </ThemeProvider>
  );
}

interface HomeScreenContentProps {
  blocks: HomepageBlock[];
  overlay: ReturnType<typeof mergePayload>['overlay'];
  showConfetti: boolean;
  campaignId: CampaignId | null;
  onSelectCampaign: (id: CampaignId | null) => void;
  activeTab: AppTabId;
  onTabChange: (tab: AppTabId) => void;
}

function HomeScreenContent({
  blocks,
  overlay,
  showConfetti,
  campaignId,
  onSelectCampaign,
  activeTab,
  onTabChange,
}: HomeScreenContentProps) {
  const theme = useTheme();
  const cartTotal = useCartTotal();

  const onAction = useCallback((action: Parameters<typeof handleAction>[0]) => {
    handleAction(action);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: HomepageBlock }) => (
      <BlockErrorBoundary blockId={item.id}>
        <BlockRenderer block={item} onAction={onAction} />
      </BlockErrorBoundary>
    ),
    [onAction],
  );

  const goHome = useCallback(() => onTabChange('home'), [onTabChange]);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.isDark ? 'light' : 'dark'} />

      {activeTab === 'home' ? (
        <>
          <View
            style={[
              styles.header,
              { backgroundColor: theme.surface, borderBottomColor: theme.border },
            ]}
          >
            <View style={[styles.accentLine, { backgroundColor: theme.primary }]} />
            <View style={styles.headerRow}>
              <View>
                <Text style={[styles.brand, { color: theme.primary }]}>kiddo</Text>
                <Text style={[styles.delivery, { color: theme.textMuted }]}>
                  Delivery in 12 minutes
                </Text>
              </View>
            </View>
          </View>

          <CampaignSwitcher activeId={campaignId} onSelect={onSelectCampaign} />

          <View style={styles.feed}>
            <FullScreenOverlay overlay={overlay} showConfetti={showConfetti} />
            <FlashList
              data={blocks}
              renderItem={renderItem}
              keyExtractor={blockKeyExtractor}
              drawDistance={500}
              style={styles.list}
              contentContainerStyle={styles.listContent}
            />
          </View>
        </>
      ) : null}

      {activeTab === 'cart' ? (
        <View style={styles.tabScreen}>
          <CartPanel onBrowseHome={goHome} />
        </View>
      ) : null}

      {activeTab === 'profile' ? (
        <View style={styles.tabScreen}>
          <ProfileTabScreen />
        </View>
      ) : null}

      <BottomTabBar
        activeTab={activeTab}
        onTabPress={onTabChange}
        cartCount={cartTotal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingTop: spacing.xxl + spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    zIndex: 10,
    elevation: 10,
  },
  accentLine: { height: 3, width: '100%' },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    paddingTop: spacing.sm,
  },
  brand: {
    ...typography.hero,
    textTransform: 'lowercase',
    fontFamily: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  },
  delivery: { ...typography.caption, marginTop: 2 },
  feed: { flex: 1, position: 'relative' },
  tabScreen: { flex: 1 },
  list: { flex: 1, zIndex: 1 },
  listContent: { paddingTop: spacing.md, paddingBottom: spacing.lg },
});
