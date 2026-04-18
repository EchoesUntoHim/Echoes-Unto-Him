import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Key, CheckCircle2, Info, Copy } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { cn } from '../lib/utils';
import { AI_ENGINES, IMAGE_ENGINES, MUSIC_ENGINES, VIDEO_ENGINES } from '../constants';

interface SettingsPageProps {
  onOpenKeySelection: () => void;
  platforms: { 
    youtube: 'connected' | 'disconnected'; 
    tiktok: 'connected' | 'disconnected'; 
    naver: 'connected' | 'disconnected'; 
    tistory: 'connected' | 'disconnected'; 
    google: 'connected' | 'disconnected';
  };
  togglePlatform: (key: 'youtube' | 'tiktok' | 'naver' | 'tistory' | 'google') => void;
  aiEngine: string;
  setAiEngine: (engine: string) => void;
  apiKey: string;
  setApiKey: (key: string) => void;
  musicEngine: string;
  setMusicEngine: (engine: string) => void;
  imageEngine: string;
  setImageEngine: (engine: string) => void;
  videoEngine: string;
  setVideoEngine: (engine: string) => void;
  videoQuality: string;
  setVideoQuality: (quality: string) => void;
  audioFadeIn: number;
  setAudioFadeIn: (seconds: number) => void;
  audioFadeOut: number;
  setAudioFadeOut: (seconds: number) => void;
  onReset: () => void;
  availableModels?: {value: string, label: string, type?: string}[];
  fetchAvailableModels?: () => void;
  copyToClipboard?: (text: string) => void;
}

export const SettingsPage = ({ 
  onOpenKeySelection,
  platforms,
  togglePlatform,
  aiEngine,
  setAiEngine,
  apiKey,
  setApiKey,
  musicEngine,
  setMusicEngine,
  imageEngine,
  setImageEngine,
  videoEngine,
  setVideoEngine,
  videoQuality,
  setVideoQuality,
  audioFadeIn,
  setAudioFadeIn,
  audioFadeOut,
  setAudioFadeOut,
  onReset,
  availableModels = AI_ENGINES,
  fetchAvailableModels,
  copyToClipboard
}: SettingsPageProps) => {
  const [isKeySaved, setIsKeySaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <header>
        <h1 className="text-3xl font-bold mb-2">설정</h1>
        <p className="text-gray-400">계정 및 플랫폼 연동 설정을 관리합니다.</p>
      </header>

      <div className="space-y-6">
        <GlassCard className="space-y-6 border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 text-primary">
            <Key className="w-5 h-5" />
            <h3 className="text-lg font-bold">API 키 관리</h3>
          </div>
          
          <div className="space-y-6">
            <div className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-4">
              <div className="flex flex-col gap-4">
                <div className="space-y-1">
                  <p className="font-bold text-sm">Gemini API 키 직접 입력</p>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    외부 환경에서 사용 시 API 키를 직접 입력하여 저장할 수 있습니다.
                  </p>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="password" 
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="AIzaSy..."
                    className="flex-1 bg-[#1A1F26] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-primary outline-none"
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        localStorage.setItem('gemini_api_key', apiKey);
                        setIsKeySaved(true);
                        setTimeout(() => setIsKeySaved(false), 2000);
                      }}
                      className="px-4 py-2 bg-primary text-background rounded-lg text-xs font-black hover:neon-glow-primary transition-all shrink-0 flex items-center gap-2"
                    >
                      {isKeySaved ? <><CheckCircle2 className="w-4 h-4" /> 저장됨</> : '저장하기'}
                    </button>
                    <button 
                      onClick={fetchAvailableModels}
                      className="px-4 py-2 bg-white/10 text-white rounded-lg text-xs font-bold hover:bg-white/20 transition-all shrink-0 flex items-center gap-2"
                    >
                      엔진 확인
                    </button>
                  </div>
                </div>

                {availableModels && availableModels.length > 0 && availableModels !== AI_ENGINES && (
                  <div className="mt-2 p-3 bg-primary/10 rounded-xl border border-primary/20 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-primary flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        사용 가능한 엔진 목록 ({availableModels.length})
                      </p>
                      <button 
                        onClick={() => {
                          if (copyToClipboard) {
                            const json = JSON.stringify(availableModels, null, 2);
                            copyToClipboard(json);
                          }
                        }}
                        className="text-[10px] text-primary/60 hover:text-primary flex items-center gap-1 transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                        JSON 복사
                      </button>
                    </div>
                    <div className="space-y-2">
                      <select 
                        value={aiEngine}
                        onChange={(e) => setAiEngine(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-primary outline-none cursor-pointer"
                      >
                        <option value="" disabled>사용할 엔진을 선택하세요</option>
                        {availableModels.map((model) => (
                          <option key={model.value} value={model.value}>
                            {model.label} ({model.type === 'paid' ? '유료' : '무료'})
                          </option>
                        ))}
                      </select>
                      <p className="text-[10px] text-gray-400 px-1 italic">
                        * 선택한 엔진이 메인 텍스트 및 가사 생성에 적용됩니다.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold text-sm">AI Studio 키 선택기 (내부용)</p>
                  <p className="text-xs text-gray-400">AI Studio 환경에서만 동작합니다.</p>
                </div>
                <button 
                  onClick={onOpenKeySelection}
                  className="px-4 py-2 bg-white/10 text-white rounded-lg text-xs font-bold hover:bg-white/20 transition-all shrink-0"
                >
                  키 선택기 열기
                </button>
              </div>
            </div>
            
            <div className="pt-2 flex flex-col gap-1 text-[10px] text-gray-500">
              <div className="flex items-center gap-2">
                <Info className="w-3 h-3" />
                <span>입력된 키는 브라우저 로컬 스토리지에만 저장되며 외부로 전송되지 않습니다.</span>
              </div>
              <div className="flex items-center gap-2 pl-5">
                <span>설정에서 사용할 키를 변경할 수 있으며, 할당량이 재설정되면 무료 생성으로 자동 전환됩니다.</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="space-y-6">
          <h3 className="text-lg font-bold border-b border-white/5 pb-4">엔진 설정</h3>
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold">언어/분석 엔진</p>
                  <p className="text-xs text-gray-400">가사 생성 및 음원 분석에 사용할 AI 모델을 선택합니다.</p>
                </div>
                <select 
                  value={aiEngine}
                  onChange={(e) => setAiEngine(e.target.value)}
                  className="bg-[#1A1F26] border border-white/10 rounded-xl px-4 py-2 outline-none text-white appearance-none cursor-pointer text-sm min-w-[200px]"
                >
                  {availableModels.map(eng => (
                    <option key={eng.value} value={eng.value} className="bg-[#1A1F26] text-white">
                      {eng.label} {eng.type === 'paid' ? '(Pro)' : '(Free)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold">음악 생성 엔진</p>
                  <p className="text-xs text-gray-400">배경 음악 생성에 사용할 엔진을 선택합니다.</p>
                </div>
                <select 
                  value={musicEngine}
                  onChange={(e) => setMusicEngine(e.target.value)}
                  className="bg-[#1A1F26] border border-white/10 rounded-xl px-4 py-2 outline-none text-white appearance-none cursor-pointer text-sm min-w-[200px]"
                >
                  {MUSIC_ENGINES.map(eng => (
                    <option key={eng.value} value={eng.value} className="bg-[#1A1F26] text-white">
                      {eng.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold">이미지 생성 엔진</p>
                  <p className="text-xs text-gray-400">영상 배경 이미지 생성에 사용할 엔진을 선택합니다.</p>
                </div>
                <select 
                  value={imageEngine}
                  onChange={(e) => setImageEngine(e.target.value)}
                  className="bg-[#1A1F26] border border-white/10 rounded-xl px-4 py-2 outline-none text-white appearance-none cursor-pointer text-sm min-w-[200px]"
                >
                  {IMAGE_ENGINES.map(eng => (
                    <option key={eng.value} value={eng.value} className="bg-[#1A1F26] text-white">
                      {eng.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="space-y-6">
          <h3 className="text-lg font-bold border-b border-white/5 pb-4">플랫폼 연동</h3>
          <div className="space-y-4">
            <PlatformToggle 
              label="유튜브 쇼츠" 
              status={platforms.youtube} 
              onToggle={() => togglePlatform('youtube')}
              description="Google 계정으로 로그인하여 YouTube Data API v3 권한을 허용하면 연동됩니다. 연동 후 '업로드 준비' 탭에서 바로 영상을 업로드할 수 있습니다."
            />
            <PlatformToggle 
              label="틱톡" 
              status={platforms.tiktok} 
              onToggle={() => togglePlatform('tiktok')}
              description="TikTok for Developers 포털에서 발급받은 Client Key와 Secret을 입력하여 OAuth 인증을 완료하면 연동됩니다."
            />
            <PlatformToggle 
              label="네이버 블로그" 
              status={platforms.naver} 
              onToggle={() => togglePlatform('naver')}
              description="네이버 개발자 센터에서 '네이버 아이디로 로그인' 및 '블로그 글쓰기 API' 권한을 신청한 후 발급된 Client ID를 통해 연동할 수 있습니다."
            />
            <PlatformToggle 
              label="티스토리" 
              status={platforms.tistory} 
              onToggle={() => togglePlatform('tistory')}
              description="카카오 디벨로퍼스에서 앱을 생성하고 티스토리 Open API 권한을 활성화한 뒤, Access Token을 발급받아 연동합니다."
            />
            <PlatformToggle 
              label="구글 블로그 (Blogger)" 
              status={platforms.google} 
              onToggle={() => togglePlatform('google')}
              description="Google Cloud Console에서 Blogger API를 활성화하고 OAuth 2.0 클라이언트 ID를 발급받아 연동합니다."
            />
          </div>
        </GlassCard>

        <GlassCard className="space-y-6">
          <h3 className="text-lg font-bold border-b border-white/5 pb-4">기타 설정</h3>
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold">비디오 렌더링 품질</p>
                  <p className="text-xs text-gray-400">최종 영상의 해상도와 품질을 설정합니다.</p>
                </div>
                <select 
                  value={videoQuality}
                  onChange={(e) => {
                    setVideoQuality(e.target.value);
                    localStorage.setItem('video_quality', e.target.value);
                  }}
                  className="bg-[#1A1F26] border border-white/10 rounded-xl px-4 py-2 outline-none text-white appearance-none cursor-pointer text-sm"
                >
                  <option value="720p">720p HD (무료)</option>
                  <option value="1080p">1080p Full HD (무료)</option>
                  <option value="2k">2K Quad HD (Pro)</option>
                  <option value="4k">4K Ultra HD (Pro)</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold">오디오 페이드 인 (초)</p>
                  <p className="text-xs text-gray-400">영상 시작 시 오디오가 서서히 커지는 시간을 설정합니다.</p>
                </div>
                <input 
                  type="number"
                  min="0"
                  max="10"
                  value={audioFadeIn}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setAudioFadeIn(val);
                  }}
                  className="bg-[#1A1F26] border border-white/10 rounded-xl px-4 py-2 outline-none text-white w-20 text-sm"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold">오디오 페이드 아웃 (초)</p>
                  <p className="text-xs text-gray-400">영상 종료 시 오디오가 서서히 작아지는 시간을 설정합니다.</p>
                </div>
                <input 
                  type="number"
                  min="0"
                  max="10"
                  value={audioFadeOut}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 0;
                    setAudioFadeOut(val);
                  }}
                  className="bg-[#1A1F26] border border-white/10 rounded-xl px-4 py-2 outline-none text-white w-20 text-sm"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="font-bold text-red-500">전체 초기화</p>
                  <p className="text-xs text-gray-400">모든 설정과 작업 데이터를 삭제하고 초기 상태로 되돌립니다.</p>
                </div>
                <button 
                  onClick={onReset}
                  className="px-4 py-2 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg text-xs font-bold hover:bg-red-500 hover:text-white transition-all"
                >
                  초기화 실행
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
};

interface PlatformToggleProps {
  label: string;
  description: string;
  status: 'connected' | 'disconnected';
  onToggle: () => void;
}

const PlatformToggle = ({ 
  label, 
  description,
  status, 
  onToggle 
}: PlatformToggleProps) => {
  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-white/5 border border-white/5 transition-all hover:bg-white/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("w-2 h-2 rounded-full", status === 'connected' ? "bg-primary neon-glow-primary" : "bg-gray-600")} />
          <span className="font-bold">{label}</span>
        </div>
        <button 
          onClick={onToggle}
          className={cn(
          "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
          status === 'connected' ? "bg-red-500/10 text-red-500 hover:bg-red-500/20" : "bg-primary text-background hover:scale-105"
        )}>
          {status === 'connected' ? "연동 해제" : "연동하기"}
        </button>
      </div>
      <div className="pl-5 text-xs text-gray-400 leading-relaxed border-l-2 border-white/10 ml-1">
        {description}
      </div>
    </div>
  );
};
