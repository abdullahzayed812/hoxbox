/**
 * HOXBOX Ad Targeting Service
 * Backend theme-based ad targeting system
 * 
 * This service handles:
 * - Campaign filtering by theme (Boy/Girl/Femboy/All)
 * - User-based ad delivery
 * - Theme-specific ad metrics
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = process.env.SUPABASE_URL || "https://placeholder-url.supabase.co";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-role-key";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// Theme types
export type ThemeMode = 'boy' | 'girl' | 'femboy';
export type TargetTheme = ThemeMode | 'ALL';

export interface AdCampaign {
    id: string;
    name: string;
    imageUrl: string;
    videoUrl?: string;
    priority: number;
    status: 'ACTIVE' | 'PAUSED' | 'SCHEDULED' | 'EXPIRED';
    targetTheme: TargetTheme;
    targetCountry: string;
    targetLanguage: string;
    targetDevice: 'ALL' | 'MOBILE' | 'TABLET' | 'DESKTOP';
    startDate: string;
    endDate: string;
    impressions: number;
    clicks: number;
    createdAt: string;
}

export interface AdDeliveryResult {
    campaign: AdCampaign | null;
    reason?: string;
}

// In-memory campaign store (replace with database in production)
const campaignStore: Map<string, AdCampaign> = new Map();

/**
 * Ad Targeting Service
 * Handles theme-based ad delivery and targeting
 */
export class AdTargetingService {
    
    /**
     * Get campaigns filtered by target theme
     * @param theme - User's theme (boy/girl/femboy) or 'ALL'
     * @returns Array of campaigns targeting the specified theme
     */
    static async getCampaignsByTheme(theme: ThemeMode): Promise<AdCampaign[]> {
        const allCampaigns = Array.from(campaignStore.values());
        
        return allCampaigns.filter(campaign => {
            // Filter by status - only active campaigns
            if (campaign.status !== 'ACTIVE') return false;
            
            // Check date range
            const now = new Date();
            const startDate = new Date(campaign.startDate);
            const endDate = new Date(campaign.endDate);
            if (now < startDate || now > endDate) return false;
            
            // Theme targeting logic
            return campaign.targetTheme === theme || campaign.targetTheme === 'ALL';
        }).sort((a, b) => b.priority - a.priority);
    }
    
    /**
     * Get the best ad campaign for a user based on their theme
     * @param userId - User ID
     * @param userTheme - User's current theme
     * @param device - User's device type
     * @param country - User's country
     * @param language - User's language
     */
    static async getCampaignForUser(
        userId: string,
        userTheme: ThemeMode,
        device: string,
        country: string,
        language: string
    ): Promise<AdDeliveryResult> {
        const campaigns = await this.getCampaignsByTheme(userTheme);
        
        if (campaigns.length === 0) {
            // Fallback: try to get 'ALL' campaigns
            const fallbackCampaigns = Array.from(campaignStore.values())
                .filter(c => c.targetTheme === 'ALL' && c.status === 'ACTIVE');
            
            if (fallbackCampaigns.length === 0) {
                return { campaign: null, reason: 'NO_CAMPAIGNS_AVAILABLE' };
            }
            
            const bestCampaign = fallbackCampaigns.sort((a, b) => b.priority - a.priority)[0];
            await this.incrementImpression(bestCampaign.id);
            return { campaign: bestCampaign };
        }
        
        // Filter by additional targeting criteria
        const filteredCampaigns = campaigns.filter(campaign => {
            // Device targeting
            if (campaign.targetDevice !== 'ALL') {
                const deviceMatch = campaign.targetDevice === device;
                if (!deviceMatch) return false;
            }
            
            // Country targeting
            if (campaign.targetCountry !== 'ALL' && campaign.targetCountry !== country) {
                return false;
            }
            
            // Language targeting
            if (campaign.targetLanguage !== 'ALL' && campaign.targetLanguage !== language) {
                return false;
            }
            
            return true;
        });
        
        if (filteredCampaigns.length === 0) {
            // Return highest priority campaign if no exact match
            await this.incrementImpression(campaigns[0].id);
            return { campaign: campaigns[0] };
        }
        
        // Return highest priority campaign
        const bestCampaign = filteredCampaigns[0];
        await this.incrementImpression(bestCampaign.id);
        return { campaign: bestCampaign };
    }
    
    /**
     * Create a new campaign with theme targeting
     */
    static async createCampaign(campaign: Omit<AdCampaign, 'id' | 'createdAt' | 'impressions' | 'clicks'>): Promise<AdCampaign> {
        const newCampaign: AdCampaign = {
            ...campaign,
            id: `campaign_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            impressions: 0,
            clicks: 0,
            createdAt: new Date().toISOString()
        };
        
        campaignStore.set(newCampaign.id, newCampaign);
        
        // Save to database
        await supabase.from("ad_campaigns").insert({
            id: newCampaign.id,
            name: newCampaign.name,
            image_url: newCampaign.imageUrl,
            video_url: newCampaign.videoUrl,
            priority: newCampaign.priority,
            status: newCampaign.status,
            target_theme: newCampaign.targetTheme,
            target_country: newCampaign.targetCountry,
            target_language: newCampaign.targetLanguage,
            target_device: newCampaign.targetDevice,
            start_date: newCampaign.startDate,
            end_date: newCampaign.endDate,
            impressions: 0,
            clicks: 0
        });
        
        return newCampaign;
    }
    
    /**
     * Update campaign theme targeting
     */
    static async updateCampaignTheme(campaignId: string, newTheme: TargetTheme): Promise<boolean> {
        const campaign = campaignStore.get(campaignId);
        if (!campaign) return false;
        
        campaign.targetTheme = newTheme;
        campaignStore.set(campaignId, campaign);
        
        // Update in database
        await supabase
            .from("ad_campaigns")
            .update({ target_theme: newTheme })
            .eq("id", campaignId);
        
        return true;
    }
    
    /**
     * Increment impression count
     */
    private static async incrementImpression(campaignId: string): Promise<void> {
        const campaign = campaignStore.get(campaignId);
        if (campaign) {
            campaign.impressions++;
            campaignStore.set(campaignId, campaign);
        }
        
        await supabase
            .from("ad_campaigns")
            .update({ impressions: campaign?.impressions || 0 })
            .eq("id", campaignId);
    }
    
    /**
     * Record click and calculate CTR
     */
    static async recordClick(campaignId: string): Promise<{ ctr: number }> {
        const campaign = campaignStore.get(campaignId);
        if (campaign) {
            campaign.clicks++;
            campaignStore.set(campaignId, campaign);
            
            await supabase
                .from("ad_campaigns")
                .update({ clicks: campaign.clicks })
                .eq("id", campaignId);
        }
        
        const ctr = campaign && campaign.impressions > 0 
            ? (campaign.clicks / campaign.impressions) * 100 
            : 0;
        
        return { ctr };
    }
    
    /**
     * Get analytics per theme
     */
    static async getThemeAnalytics(theme: ThemeMode): Promise<{
        totalCampaigns: number;
        activeCampaigns: number;
        totalImpressions: number;
        totalClicks: number;
        averageCTR: number;
    }> {
        const campaigns = await this.getCampaignsByTheme(theme);
        
        const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);
        const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
        const averageCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
        
        return {
            totalCampaigns: Array.from(campaignStore.values()).filter(
                c => c.targetTheme === theme || c.targetTheme === 'ALL'
            ).length,
            activeCampaigns: campaigns.length,
            totalImpressions,
            totalClicks,
            averageCTR
        };
    }
    
    /**
     * Get per-theme breakdown for a campaign
     */
    static async getCampaignThemeBreakdown(campaignId: string): Promise<Record<ThemeMode, {
        impressions: number;
        clicks: number;
        ctr: number;
    }>> {
        // Production: Query database for theme-specific metrics
        const themes: ThemeMode[] = ['boy', 'girl', 'femboy'];
        const result: Record<ThemeMode, { impressions: number; clicks: number; ctr: number }> = {
            boy: { impressions: 0, clicks: 0, ctr: 0 },
            girl: { impressions: 0, clicks: 0, ctr: 0 },
            femboy: { impressions: 0, clicks: 0, ctr: 0 }
        };

        try {
            const { data, error } = await supabase
                .from('ads_impressions')
                .select('theme, clicks')
                .eq('campaign_id', campaignId);

            if (error) {
                console.error('[AdsTargetingService] getCampaignThemeBreakdown error:', error);
                return result;
            }

            // Aggregate by theme
            for (const theme of themes) {
                const themeData = data?.filter(row => row.theme === theme) || [];
                const impressions = themeData.length;
                const clicks = themeData.reduce((sum, row) => sum + (row.clicks || 0), 0);
                result[theme] = {
                    impressions,
                    clicks,
                    ctr: impressions > 0 ? (clicks / impressions) * 100 : 0
                };
            }

            return result;
        } catch (error) {
            console.error('[AdsTargetingService] getCampaignThemeBreakdown error:', error);
            return result;
        }
    }
}

// Seed initial campaigns
const seedCampaigns = async () => {
    const initialCampaigns: Omit<AdCampaign, 'id' | 'createdAt' | 'impressions' | 'clicks'>[] = [
        {
            name: 'بانر الصيف الحصري',
            imageUrl: 'https://placeholder.com/summer.jpg',
            priority: 1,
            status: 'ACTIVE',
            targetTheme: 'ALL',
            targetCountry: 'SA',
            targetLanguage: 'ar',
            targetDevice: 'ALL',
            startDate: '2024-06-01',
            endDate: '2024-08-31'
        },
        {
            name: 'إعلان رمضان للبنات',
            imageUrl: 'https://placeholder.com/ramadan_girl.jpg',
            priority: 2,
            status: 'ACTIVE',
            targetTheme: 'girl',
            targetCountry: 'ALL',
            targetLanguage: 'ar',
            targetDevice: 'MOBILE',
            startDate: '2024-02-01',
            endDate: '2024-03-31'
        },
        {
            name: 'إعلان البويات',
            imageUrl: 'https://placeholder.com/boy_ad.jpg',
            priority: 1,
            status: 'ACTIVE',
            targetTheme: 'boy',
            targetCountry: 'ALL',
            targetLanguage: 'ar',
            targetDevice: 'ALL',
            startDate: '2024-01-01',
            endDate: '2024-12-31'
        },
        {
            name: 'إعلان Femboy',
            imageUrl: 'https://placeholder.com/femboy_ad.jpg',
            priority: 1,
            status: 'ACTIVE',
            targetTheme: 'femboy',
            targetCountry: 'ALL',
            targetLanguage: 'ar',
            targetDevice: 'MOBILE',
            startDate: '2024-01-01',
            endDate: '2024-12-31'
        }
    ];
    
    for (const campaign of initialCampaigns) {
        await AdTargetingService.createCampaign(campaign);
    }
};

// Export service
export default AdTargetingService;