import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { 
  Eye, 
  Ear, 
  Hand, 
  Brain, 
  Type, 
  Contrast,
  Languages,
  Mic,
  Volume2,
  Smartphone,
  Zap,
  ChevronRight,
  Check
} from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";

export function AccessibilitySettings() {
  const [settings, setSettings] = useState({
    highContrast: false,
    colorBlindMode: "none",
    largeText: false,
    textSize: 100,
    reduceMotion: false,
    voiceControl: false,
    screenReader: true,
    hapticFeedback: true,
    audioDescriptions: false,
    simplifiedMode: false,
    captions: true
  });

  const updateSetting = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <div className={`min-h-screen ${settings.highContrast ? 'bg-black' : 'bg-[#F5F5F5]'} pb-24`}>
      {/* Header */}
      <div className={`${settings.highContrast ? 'bg-black border-white' : 'bg-white border-[#E0E0E0]'} p-4 sticky top-0 z-10 border-b`}>
        <h2 className={settings.highContrast ? 'text-white' : ''}>Accessibility</h2>
        <p className={settings.highContrast ? 'text-white' : 'text-[#757575]'}>
          Customize Synergy for your needs
        </p>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Visual Accessibility */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Eye className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Visual</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl overflow-hidden`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            {/* High Contrast Mode */}
            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h5 className={settings.highContrast ? 'text-white' : ''}>High Contrast Mode</h5>
                  <Badge className="bg-[#2196F3] text-white">Recommended</Badge>
                </div>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Black background with white text
                </p>
              </div>
              <Switch 
                checked={settings.highContrast}
                onCheckedChange={(checked) => updateSetting('highContrast', checked)}
              />
            </div>

            {/* Color Blind Support */}
            <div className={`p-4 ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h5 className={settings.highContrast ? 'text-white' : ''}>Color Blind Support</h5>
                  <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                    Patterns and icons supplement colors
                  </p>
                </div>
                <ChevronRight className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`} />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {['None', 'Protanopia', 'Deuteranopia', 'Tritanopia'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => updateSetting('colorBlindMode', mode.toLowerCase())}
                    className={`p-2 rounded-lg text-xs transition-colors ${
                      settings.colorBlindMode === mode.toLowerCase()
                        ? settings.highContrast 
                          ? 'bg-white text-black' 
                          : 'bg-[#2196F3] text-white'
                        : settings.highContrast
                          ? 'bg-[#1c1c1e] text-white'
                          : 'bg-[#F5F5F5] text-[#757575]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Text Size */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h5 className={settings.highContrast ? 'text-white' : ''}>Text Size</h5>
                  <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                    {settings.textSize}% of default
                  </p>
                </div>
                <Type className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`} />
              </div>
              <Slider
                value={[settings.textSize]}
                onValueChange={(value) => updateSetting('textSize', value[0])}
                min={75}
                max={200}
                step={25}
                className="mb-2"
              />
              <div className="flex justify-between text-xs" style={{ color: settings.highContrast ? 'white' : '#757575' }}>
                <span>Smaller</span>
                <span>Larger</span>
              </div>
            </div>
          </div>
        </div>

        {/* Auditory Accessibility */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Ear className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Auditory</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl overflow-hidden`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>Live Captions</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Caption video and audio content
                </p>
              </div>
              <Switch 
                checked={settings.captions}
                onCheckedChange={(checked) => updateSetting('captions', checked)}
              />
            </div>

            <div className="p-4 flex items-center justify-between">
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>Audio Descriptions</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Describe visual elements
                </p>
              </div>
              <Switch 
                checked={settings.audioDescriptions}
                onCheckedChange={(checked) => updateSetting('audioDescriptions', checked)}
              />
            </div>
          </div>
        </div>

        {/* Motor Accessibility */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Hand className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Motor</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl overflow-hidden`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>Voice Control</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Control app with voice commands
                </p>
              </div>
              <Switch 
                checked={settings.voiceControl}
                onCheckedChange={(checked) => updateSetting('voiceControl', checked)}
              />
            </div>

            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>Haptic Feedback</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Vibration feedback for actions
                </p>
              </div>
              <Switch 
                checked={settings.hapticFeedback}
                onCheckedChange={(checked) => updateSetting('hapticFeedback', checked)}
              />
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h5 className={settings.highContrast ? 'text-white' : ''}>Touch Targets</h5>
                  <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                    All buttons are 44x44pt minimum
                  </p>
                </div>
                <Check className="w-5 h-5 text-[#4CAF50]" />
              </div>
            </div>
          </div>
        </div>

        {/* Cognitive Accessibility */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Brain className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Cognitive</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl overflow-hidden`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>Simplified Mode</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Reduced information density
                </p>
              </div>
              <Switch 
                checked={settings.simplifiedMode}
                onCheckedChange={(checked) => updateSetting('simplifiedMode', checked)}
              />
            </div>

            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>Reduce Motion</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Minimize animations
                </p>
              </div>
              <Switch 
                checked={settings.reduceMotion}
                onCheckedChange={(checked) => updateSetting('reduceMotion', checked)}
              />
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h5 className={settings.highContrast ? 'text-white' : ''}>Plain Language</h5>
                  <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                    8th grade reading level
                  </p>
                </div>
                <Check className="w-5 h-5 text-[#4CAF50]" />
              </div>
            </div>
          </div>
        </div>

        {/* Screen Reader */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Volume2 className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Screen Reader</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl overflow-hidden`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            <div className={`p-4 flex items-center justify-between ${settings.highContrast ? 'border-b-2 border-white' : 'border-b border-[#E0E0E0]'}`}>
              <div className="flex-1">
                <h5 className={settings.highContrast ? 'text-white' : ''}>VoiceOver / TalkBack</h5>
                <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                  Screen reader optimization
                </p>
              </div>
              <Switch 
                checked={settings.screenReader}
                onCheckedChange={(checked) => updateSetting('screenReader', checked)}
              />
            </div>

            <div className="p-4">
              <h5 className={`mb-3 ${settings.highContrast ? 'text-white' : ''}`}>Features</h5>
              <div className="space-y-2">
                {[
                  'All elements have descriptive labels',
                  'Logical reading order',
                  'Announcement for state changes',
                  'Alternative text for images',
                  'Table data for charts'
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4CAF50] mt-0.5 flex-shrink-0" />
                    <span className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Language Support */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Languages className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Language & Region</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl p-4`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            <div className="grid grid-cols-2 gap-2">
              {['English', 'Spanish', 'French', 'German', 'Mandarin', 'Japanese', 'Arabic', 'Hebrew'].map((lang) => (
                <button
                  key={lang}
                  className={`p-3 rounded-lg text-left transition-colors ${
                    lang === 'English'
                      ? settings.highContrast 
                        ? 'bg-white text-black' 
                        : 'bg-[#2196F3] text-white'
                      : settings.highContrast
                        ? 'bg-[#1c1c1e] text-white'
                        : 'bg-[#F5F5F5] text-[#757575]'
                  }`}
                >
                  <span className="text-sm">{lang}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Preview Example */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Smartphone className={`w-5 h-5 ${settings.highContrast ? 'text-white' : 'text-[#2196F3]'}`} />
            <h3 className={settings.highContrast ? 'text-white' : ''}>Preview</h3>
          </div>

          <div className={`${settings.highContrast ? 'bg-black border-2 border-white' : 'bg-white'} rounded-2xl p-4`} style={{ boxShadow: settings.highContrast ? 'none' : 'var(--shadow-level-2)' }}>
            <h4 
              className={settings.highContrast ? 'text-white mb-2' : 'mb-2'}
              style={{ fontSize: `${16 * (settings.textSize / 100)}px` }}
            >
              Sample Health Card
            </h4>
            <p 
              className={settings.highContrast ? 'text-white mb-4' : 'text-[#757575] mb-4'}
              style={{ fontSize: `${14 * (settings.textSize / 100)}px` }}
            >
              This preview shows how content appears with your current accessibility settings.
            </p>
            <Button 
              className={`${settings.highContrast ? 'bg-white text-black hover:bg-gray-200' : 'bg-[#2196F3] hover:bg-[#1565C0]'}`}
              style={{ fontSize: `${16 * (settings.textSize / 100)}px`, minHeight: '44px', minWidth: '44px' }}
            >
              Sample Button
            </Button>
          </div>
        </div>

        {/* WCAG Compliance */}
        <div className={`${settings.highContrast ? 'bg-[#1c1c1e] border-2 border-white' : 'bg-gradient-to-r from-[#4CAF50]/10 to-[#2196F3]/10 border border-[#4CAF50]'} rounded-2xl p-4`}>
          <div className="flex items-start gap-3">
            <Check className="w-6 h-6 text-[#4CAF50] flex-shrink-0" />
            <div>
              <h5 className={settings.highContrast ? 'text-white mb-2' : 'mb-2'}>WCAG 2.1 Level AA Compliant</h5>
              <p className={`text-sm ${settings.highContrast ? 'text-white' : 'text-[#757575]'}`}>
                Synergy meets international accessibility standards including WCAG 2.1 Level AA, 
                Section 508, and ADA compliance requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
