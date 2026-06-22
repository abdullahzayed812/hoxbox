/**
 * HOXBOX VIDEO PLAYER SYSTEM V1
 * Vertical Shorts Video Player
 * 9:16 Aspect Ratio Support
 */

export interface VideoConfig {
    url: string;
    poster?: string;
    title: string;
    episodeNumber: number;
    seasonNumber: number;
    seriesId: string;
    duration: number;
    nextEpisode?: VideoConfig;
}

export interface PlayerState {
    isPlaying: boolean;
    isPaused: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    isMuted: boolean;
    quality: 'auto' | '1080p' | '720p' | '480p' | '360p';
    isFullscreen: boolean;
    isLoading: boolean;
    hasError: boolean;
}

export interface WatermarkConfig {
    text: string;
    position: string;
    opacity: number;
}

class HOXVideoPlayer {
    private videoElement: HTMLVideoElement | null = null;
    private containerElement: HTMLElement | null = null;
    private state: PlayerState;
    private currentVideo: VideoConfig | null = null;

    constructor() {
        this.state = {
            isPlaying: false,
            isPaused: false,
            currentTime: 0,
            duration: 0,
            volume: 1,
            isMuted: false,
            quality: 'auto',
            isFullscreen: false,
            isLoading: true,
            hasError: false
        };
    }

    initialize(containerId: string, config: VideoConfig): void {
        const container = document.getElementById(containerId);
        if (!container) return;

        this.containerElement = container;
        this.currentVideo = config;

        container.innerHTML = `
            <div class="hox-video-player">
                <video id="hox-video" playsinline></video>
                <div class="hox-watermark">HOXBOX</div>
                <div class="hox-loading"><div class="spinner"></div></div>
                <div class="hox-controls">
                    <div class="hox-progress"><div class="hox-progress-fill"></div></div>
                    <div class="hox-buttons">
                        <button class="hox-btn-play">▶</button>
                        <span class="hox-time">0:00 / 0:00</span>
                        <button class="hox-btn-mute">🔊</button>
                        <button class="hox-btn-fullscreen">⛶</button>
                    </div>
                </div>
                <div class="hox-tap-area"></div>
            </div>
            <style>
                .hox-video-player { position: relative; width: 100%; height: 100%; background: #0f0f1a; overflow: hidden; }
                .hox-video-player video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
                .hox-watermark { position: absolute; bottom: 16px; right: 16px; color: white; opacity: 0.3; font-weight: 700; font-size: 14px; z-index: 100; }
                .hox-loading { position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: rgba(15, 15, 26, 0.9); z-index: 50; }
                .spinner { width: 48px; height: 48px; border: 4px solid rgba(255, 107, 53, 0.3); border-top-color: #ff6b35; border-radius: 50%; animation: spin 1s linear infinite; }
                @keyframes spin { to { transform: rotate(360deg); } }
                .hox-controls { position: absolute; bottom: 0; left: 0; right: 0; padding: 16px; background: linear-gradient(transparent, rgba(0,0,0,0.8)); z-index: 60; opacity: 0; transition: opacity 0.3s; }
                .hox-video-player:hover .hox-controls { opacity: 1; }
                .hox-progress { width: 100%; height: 4px; background: rgba(255,255,255,0.2); border-radius: 2px; cursor: pointer; margin-bottom: 12px; }
                .hox-progress-fill { height: 100%; background: #ff6b35; border-radius: 2px; width: 0%; }
                .hox-buttons { display: flex; align-items: center; gap: 16px; }
                .hox-btn-play { width: 48px; height: 48px; border-radius: 50%; background: rgba(255, 107, 53, 0.9); border: none; color: white; font-size: 20px; cursor: pointer; }
                .hox-time { color: white; font-size: 14px; }
                .hox-btn-mute, .hox-btn-fullscreen { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.1); border: none; color: white; font-size: 16px; cursor: pointer; }
                .hox-tap-area { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 40; cursor: pointer; }
            </style>
        `;

        this.videoElement = document.getElementById('hox-video') as HTMLVideoElement;
        if (this.videoElement) {
            this.videoElement.src = config.url;
            this.videoElement.poster = config.poster || '';
            this.setupEvents();
        }
    }

    private setupEvents(): void {
        if (!this.videoElement) return;

        this.videoElement.onloadedmetadata = () => {
            this.state.duration = this.videoElement!.duration;
            this.state.isLoading = false;
            this.updateTime();
        };

        this.videoElement.ontimeupdate = () => {
            this.state.currentTime = this.videoElement!.currentTime;
            this.updateProgress();
            this.updateTime();
        };

        this.videoElement.onended = () => {
            this.onEnded();
        };

        // Controls
        this.containerElement?.querySelector('.hox-btn-play')?.addEventListener('click', () => this.togglePlay());
        this.containerElement?.querySelector('.hox-tap-area')?.addEventListener('click', () => this.togglePlay());
        this.containerElement?.querySelector('.hox-btn-mute')?.addEventListener('click', () => this.toggleMute());
        this.containerElement?.querySelector('.hox-btn-fullscreen')?.addEventListener('click', () => this.toggleFullscreen());
    }

    play(): void {
        this.videoElement?.play();
        this.state.isPlaying = true;
    }

    pause(): void {
        this.videoElement?.pause();
        this.state.isPlaying = false;
    }

    togglePlay(): void {
        if (this.state.isPlaying) this.pause(); else this.play();
    }

    toggleMute(): void {
        if (this.videoElement) {
            this.videoElement.muted = !this.videoElement.muted;
            this.state.isMuted = this.videoElement.muted;
        }
    }

    toggleFullscreen(): void {
        this.containerElement?.requestFullscreen();
    }

    seek(time: number): void {
        if (this.videoElement) this.videoElement.currentTime = time;
    }

    private updateProgress(): void {
        const fill = this.containerElement?.querySelector('.hox-progress-fill') as HTMLElement;
        if (fill && this.state.duration > 0) {
            fill.style.width = `${(this.state.currentTime / this.state.duration) * 100}%`;
        }
    }

    private updateTime(): void {
        const timeEl = this.containerElement?.querySelector('.hox-time');
        if (timeEl) {
            timeEl.textContent = `${this.formatTime(this.state.currentTime)} / ${this.formatTime(this.state.duration)}`;
        }
    }

    private formatTime(s: number): string {
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return `${m}:${sec.toString().padStart(2, '0')}`;
    }

    private onEnded(): void {
        if (this.currentVideo?.nextEpisode) {
            this.currentVideo = this.currentVideo.nextEpisode;
            if (this.videoElement) {
                this.videoElement.src = this.currentVideo.url;
                this.play();
            }
        }
    }

    destroy(): void {
        if (this.containerElement) this.containerElement.innerHTML = '';
    }

    getState(): PlayerState {
        return { ...this.state };
    }
}

export const videoPlayer = new HOXVideoPlayer();
export default HOXVideoPlayer;