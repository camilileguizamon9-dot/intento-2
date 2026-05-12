/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Trophy, 
  User, 
  Map as MapIcon, 
  School, 
  ArrowRight,
  Terminal,
  Palette,
  Database,
  Lock,
  ArrowLeft,
  Bolt,
  Save,
  Play,
  Settings as SettingsIcon,
  Cloud,
  RefreshCw,
  MessageSquare,
  HeartHandshake,
  Eye,
  ZoomIn,
  RefreshCcw,
  Edit,
  Camera,
  Trash2,
  CheckCircle2,
  LayoutGrid,
  Coins
} from 'lucide-react';
import { IMAGES } from './constants';

type Screen = 'dashboard' | 'editor' | 'profile' | 'quiz' | 'settings';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentScreen} />;
      case 'editor': return <Editor onNavigate={setCurrentScreen} />;
      case 'profile': return <Profile onNavigate={setCurrentScreen} />;
      case 'quiz': return <Quiz onNavigate={setCurrentScreen} />;
      case 'settings': return <Settings onNavigate={setCurrentScreen} />;
      default: return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col max-w-md mx-auto relative overflow-hidden ring-1 ring-on-surface/5">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col pb-20 overflow-y-auto"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-surface border-t border-on-surface/5 px-6 py-3 flex justify-between items-center z-50">
        <NavItem 
          active={currentScreen === 'dashboard'} 
          onClick={() => setCurrentScreen('dashboard')} 
          icon={<MapIcon size={24} />} 
          label="Mapa" 
        />
        <NavItem 
          active={currentScreen === 'editor'} 
          onClick={() => setCurrentScreen('editor')} 
          icon={<School size={24} />} 
          label="Lab" 
        />
        <NavItem 
          active={false} 
          onClick={() => setCurrentScreen('quiz')} 
          icon={<Rocket size={24} />} 
          label="Quiz" 
        />
        <NavItem 
          active={currentScreen === 'profile' || currentScreen === 'settings'} 
          onClick={() => setCurrentScreen('profile')} 
          icon={<User size={24} />} 
          label="Perfil" 
        />
      </nav>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-on-surface-variant opacity-60'}`}
    >
      <div className={`p-1 rounded-full ${active ? 'neo-raised bg-surface mb-0.5' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-semibold">{label}</span>
    </button>
  );
}

{/* --- Screens Implementation --- */}

function Dashboard({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <>
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-surface z-10 backdrop-blur-sm bg-surface/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface neo-raised flex items-center justify-center text-primary">
            <Rocket size={20} fill="currentColor" fillOpacity={0.2} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-on-surface">Código Galáctico</h1>
        </div>
        <div className="flex gap-3">
          <div className="neo-raised bg-surface rounded-full px-3 py-1.5 flex items-center gap-2">
            <Bolt size={16} className="text-orange-500" fill="currentColor" />
            <span className="text-xs font-bold">7 D</span>
          </div>
          <div className="neo-raised bg-surface rounded-full px-3 py-1.5 flex items-center gap-2">
            <Coins size={16} className="text-primary" />
            <span className="text-xs font-bold">1250</span>
          </div>
        </div>
      </header>

      <main className="px-6 pb-8 space-y-8">
        <section className="mt-4">
          <div className="neo-raised bg-surface rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Progreso Galáctico</h2>
              <span className="text-primary font-bold">33%</span>
            </div>
            <div className="w-full h-4 bg-surface neo-inset rounded-full p-1 mb-3">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(99,102,241,0.5)]" 
                style={{ width: '33%' }} 
              />
            </div>
            <p className="text-on-surface-variant text-sm">1 de 3 Módulos completados</p>
            <button 
              onClick={() => onNavigate('quiz')}
              className="mt-6 w-full py-4 bg-surface rounded-xl neo-raised neo-pressed flex items-center justify-center gap-3 text-primary font-bold"
            >
              <span>Continuar Lección</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <section className="relative flex flex-col items-center py-8">
          <div className="absolute top-0 bottom-0 w-3 bg-surface neo-inset rounded-full" />
          
          <div className="relative z-10 w-full mb-16 flex flex-col items-center">
            <div className="w-24 h-24 mb-4 rounded-full bg-surface neo-raised border-4 border-primary flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
              <Terminal size={40} className="text-primary" fill="currentColor" fillOpacity={0.2} />
            </div>
            <div className="neo-raised bg-surface rounded-xl px-6 py-3 text-center">
              <h3 className="font-bold text-on-surface">Iniciación HTML</h3>
              <p className="text-[10px] text-primary font-black uppercase tracking-widest">Completado</p>
            </div>
            <div className="absolute -right-2 top-8 w-24 h-24 opacity-20 rotate-12 pointer-events-none">
              <img src={IMAGES.HTML_ICON} alt="HTML" className="w-full h-full object-contain" />
            </div>
          </div>

          <div className="relative z-10 w-full mb-16 flex flex-col items-center">
            <div 
              onClick={() => onNavigate('editor')}
              className="w-24 h-24 mb-4 rounded-full bg-surface neo-inset flex items-center justify-center cursor-pointer group hover:neo-raised transition-all"
            >
              <Palette size={40} className="text-on-surface-variant opacity-60 group-hover:text-primary group-hover:opacity-100 transition-all" />
            </div>
            <div className="neo-raised bg-surface rounded-xl px-6 py-3 text-center border-2 border-primary/20">
              <h3 className="font-bold text-on-surface">Estilo CSS</h3>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Lock size={10} className="text-on-surface-variant" />
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Próxima Parada</p>
              </div>
            </div>
            <div className="absolute -left-4 top-4 w-32 h-32 opacity-10 -rotate-12 pointer-events-none">
                <img src={IMAGES.CSS_ICON} alt="CSS" className="w-full h-full object-contain" />
            </div>
          </div>

          <div className="relative z-10 w-full mb-8 flex flex-col items-center opacity-60">
            <div className="w-24 h-24 mb-4 rounded-full bg-surface neo-inset flex items-center justify-center">
              <Database size={40} className="text-on-surface-variant" />
            </div>
            <div className="neo-raised bg-surface rounded-xl px-6 py-3 text-center">
              <h3 className="font-bold text-on-surface">Lógica JS</h3>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Lock size={10} className="text-on-surface-variant" />
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Bloqueado</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function Editor({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <>
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-surface z-10">
        <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 neo-raised rounded-full flex items-center justify-center text-on-surface neo-pressed">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-lg font-bold">Laboratorio Estelar</h2>
        <button className="w-10 h-10 neo-raised rounded-full flex items-center justify-center text-primary neo-pressed">
          <Bolt size={20} fill="currentColor" />
        </button>
      </header>

      <div className="flex border-b border-on-surface/5 mx-6 gap-8 mb-6">
        <button className="border-b-2 border-primary text-primary pb-3 pt-2 font-bold text-xs">Flores con CSS</button>
        <button className="border-b-2 border-transparent text-on-surface-variant pb-3 pt-2 font-bold text-xs opacity-60">Imágenes Galácticas</button>
      </div>

      <main className="px-6 space-y-6 flex-1 flex flex-col">
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Editor de Código</span>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
          </div>
          <div className="neo-inset bg-surface rounded-2xl p-4 font-mono text-xs overflow-hidden h-40 leading-relaxed">
            <div className="text-primary">.flor-neomorfica <span className="text-on-surface">{"{"}</span></div>
            <div className="pl-4"><span className="text-tertiary">display</span>: flex;</div>
            <div className="pl-4"><span className="text-tertiary">border-radius</span>: 50%;</div>
            <div className="pl-4"><span className="text-tertiary">box-shadow</span>: 6px 6px 12px <span className="text-on-surface-variant">rgba(0,0,0,0.1)</span>;</div>
            <div className="pl-4"><span className="text-tertiary">background</span>: #e8eaf0;</div>
            <div className="pl-4"><span className="text-tertiary">animation</span>: pulse 2s infinite;</div>
            <div className="text-on-surface">{"}"}</div>
            <div className="text-primary mt-1">.petalo <span className="text-on-surface">{"{"}</span> <span className="text-tertiary">opacity</span>: 0.9; <span className="text-on-surface">{"}"}</span></div>
            <div className="animate-pulse inline-block w-1.5 h-4 bg-primary ml-1 align-middle" />
          </div>
        </section>

        <section className="flex flex-col gap-2 flex-1 min-h-[240px]">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Vista Previa</span>
            <div className="flex items-center gap-1.5 text-primary text-[10px] font-bold uppercase tracking-widest">
              <Eye size={12} />
              Activo
            </div>
          </div>
          <div className="neo-raised bg-surface rounded-2xl flex-1 relative flex items-center justify-center overflow-hidden">
            {/* Flower Art */}
            <div className="relative w-40 h-40 flex items-center justify-center">
                <div className="absolute w-12 h-12 rounded-full neo-inset z-10 flex items-center justify-center">
                    <div className="w-6 h-6 rounded-full bg-primary/20" />
                </div>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <div 
                        key={deg} 
                        className="absolute w-14 h-14 bg-surface neo-raised rounded-[20%_80%_20%_80%] shadow-lg"
                        style={{ transform: `rotate(${deg}deg) translateY(-28px)` }}
                    />
                ))}
            </div>
            
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button className="w-8 h-8 rounded-full neo-raised bg-surface text-on-surface-variant flex items-center justify-center neo-pressed">
                <ZoomIn size={14} />
              </button>
              <button className="w-8 h-8 rounded-full neo-raised bg-surface text-on-surface-variant flex items-center justify-center neo-pressed">
                <RefreshCcw size={14} />
              </button>
            </div>
          </div>
        </section>

        <div className="flex gap-4 py-2">
            <button className="flex-1 py-3 px-4 rounded-xl neo-raised bg-surface text-on-surface-variant font-bold text-sm flex items-center justify-center gap-2 neo-pressed">
                <Save size={16} />
                Guardar
            </button>
            <button className="flex-1 py-3 px-4 rounded-xl neo-raised bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 neo-pressed">
                <Play size={16} fill="currentColor" />
                Ejecutar
            </button>
        </div>
      </main>
    </>
  );
}

function Quiz({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <>
      <header className="px-6 py-4 flex items-center bg-surface sticky top-0 z-10">
        <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 neo-raised rounded-full flex items-center justify-center text-primary neo-pressed">
          <ArrowLeft size={20} />
        </button>
        <h2 class="ml-4 text-on-surface text-lg font-bold tracking-tight">Código Galáctico</h2>
      </header>

      <div className="px-6 py-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest opacity-60">Misión HTML</span>
          <span className="text-primary text-xs font-bold uppercase tracking-widest">40% completado</span>
        </div>
        <div className="h-3 w-full bg-surface neo-inset rounded-full p-0.5">
          <div className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]" style={{ width: '40%' }} />
        </div>
      </div>

      <main className="px-6 pt-8 space-y-6">
        <div>
            <span className="text-tertiary text-[10px] font-black uppercase tracking-widest block mb-1">Misión 03</span>
            <h1 className="text-2xl font-bold text-on-surface leading-snug">Etiquetas de Imagen</h1>
            <p className="text-on-surface-variant text-sm mt-2">¿Qué etiqueta se utiliza para mostrar una imagen en HTML?</p>
        </div>

        <div className="neo-raised bg-surface p-5 rounded-2xl">
            <div className="flex items-center gap-1.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-on-surface/5" />
                <div className="w-2.5 h-2.5 rounded-full bg-on-surface/5" />
                <span className="ml-1.5 text-[10px] font-mono text-on-surface-variant font-bold">index.html</span>
            </div>
            <div className="neo-inset bg-surface-container p-4 rounded-xl mb-4">
                <code className="text-primary font-mono text-xs leading-relaxed">
                    &lt;<span className="text-tertiary">img</span> <br/>
                    &nbsp;&nbsp;src=<span className="text-on-surface">"planeta.jpg"</span> <br/>
                    &nbsp;&nbsp;alt=<span className="text-on-surface">"Marte"</span> /&gt;
                </code>
            </div>
            <div className="rounded-xl overflow-hidden border-2 border-surface border-opacity-50 neo-raised h-32 relative">
                <img src={IMAGES.MARS_PLANET} alt="Marte" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
        </div>

        <div className="space-y-4">
            <QuizOption label="<image>" />
            <QuizOption label="<img>" selected correct />
            <QuizOption label="<picture>" />
        </div>
      </main>

      <footer className="p-6">
        <button className="w-full py-4 rounded-2xl neo-raised bg-surface text-primary font-bold text-lg neo-pressed flex items-center justify-center gap-2">
            <Rocket size={20} />
            Comprobar
        </button>
      </footer>
    </>
  );
}

function QuizOption({ label, selected, correct }: { label: string, selected?: boolean, correct?: boolean }) {
  return (
    <button className={`w-full p-4 rounded-xl flex items-center gap-4 transition-all ${selected ? 'neo-inset' : 'neo-raised bg-surface hover:neo-inset'}`}>
        <div className={`w-6 h-6 rounded-full neo-inset flex items-center justify-center ${selected ? 'bg-primary/10' : ''}`}>
            {selected && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
        </div>
        <span className={`text-sm font-bold flex-1 text-left ${selected ? 'text-primary' : 'text-on-surface'}`}>{label}</span>
        {correct && selected && <CheckCircle2 size={20} className="text-primary" fill="currentColor" fillOpacity={0.1} />}
    </button>
  );
}

function Profile({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <>
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-surface z-10">
        <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 neo-raised rounded-full flex items-center justify-center text-on-surface neo-pressed">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-lg font-bold">Código Galáctico</h2>
        <button onClick={() => onNavigate('settings')} className="w-10 h-10 neo-raised rounded-full flex items-center justify-center text-on-surface neo-pressed">
          <SettingsIcon size={20} />
        </button>
      </header>

      <main className="pb-8 overflow-x-hidden">
        <div className="flex flex-col items-center py-6 px-6 gap-6">
            <div className="relative animate-float">
                <div className="w-36 h-36 rounded-full neo-raised p-2 bg-surface">
                    <img 
                      src={IMAGES.AVATAR_ASTRONAUT} 
                      alt="Avatar" 
                      className="w-full h-full rounded-full object-cover border-4 border-surface" 
                    />
                </div>
                <button className="absolute bottom-1 right-1 w-10 h-10 bg-primary rounded-full neo-raised flex items-center justify-center text-white border-4 border-surface neo-pressed">
                    <Edit size={16} />
                </button>
            </div>
            
            <div className="text-center group cursor-default">
                <h2 className="text-2xl font-black text-on-surface tracking-tight group-hover:text-primary transition-colors">Explorador Estelar</h2>
                <div className="mt-2 neo-inset px-4 py-1.5 rounded-full inline-block">
                    <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest">Nivel 42 · Rango Comandante</p>
                </div>
            </div>

            <div className="w-full neo-inset p-5 rounded-2xl bg-surface/50">
                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest block mb-2">Biografía</span>
                <p className="text-sm italic text-on-surface-variant leading-relaxed">
                    "Explorador de las fronteras del código, buscando la armonía entre el diseño galáctico y la lógica estelar."
                </p>
            </div>
        </div>

        <div className="px-6 space-y-8">
            <div className="neo-raised rounded-2xl p-6 bg-surface">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Polvo Estelar Acumulado</span>
                    <Coins size={16} className="text-primary" />
                </div>
                <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-4xl font-black text-on-surface tracking-tighter">12,450</span>
                    <span className="text-primary text-xs font-bold">+150% este mes</span>
                </div>
                <div className="w-full h-3 bg-surface neo-inset rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full w-3/4 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                </div>
                <p className="text-[10px] text-on-surface-variant font-bold text-right mt-2">3,550 PARA NIVEL 43</p>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-bold px-1">Insignias Ganadas</h3>
                <div className="grid grid-cols-2 gap-4">
                    <Badge icon={<Terminal className="text-primary" size={28} />} title="Arquitecto HTML" subtitle="Estructuras perfectas" />
                    <Badge icon={<Palette className="text-tertiary" size={28} />} title="Estilista Galáctico" subtitle="Dominio de CSS3" />
                    <Badge icon={<Rocket size={28} className="text-primary" />} title="Piloto de Lógica" subtitle="Algoritmos de vuelo" />
                    <Badge icon={<Database size={28} className="text-on-surface-variant opacity-40 " />} title="Guardián de Datos" subtitle="Bloqueado" locked />
                </div>
            </div>

            <div className="neo-raised rounded-2xl bg-surface p-6 space-y-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 neo-inset rounded-xl flex items-center justify-center text-primary">
                        <Cloud size={24} fill="currentColor" fillOpacity={0.1} />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">Progreso Guardado</h4>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Sincronizado hace 2 min</p>
                    </div>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center justify-between neo-inset p-3 rounded-xl bg-surface/50">
                        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Vínculo Estelar</span>
                        <span className="text-primary text-xs font-black">explorador@cosmos.io</span>
                    </div>
                    <button className="w-full py-3 neo-raised rounded-xl text-primary font-bold text-xs flex items-center justify-center gap-2 neo-pressed">
                        <RefreshCw size={14} />
                        Gestionar Sincronización
                    </button>
                </div>
            </div>

            <div className="space-y-4 pb-8">
                <h3 className="text-lg font-bold px-1">Comunidad y Ayuda</h3>
                <div className="flex gap-4">
                    <button className="flex-1 neo-raised p-4 rounded-2xl flex flex-col items-center gap-2 neo-pressed bg-surface">
                        <MessageSquare size={24} className="text-primary" />
                        <span className="text-xs font-bold text-on-surface tracking-tight">Pedir Ayuda</span>
                    </button>
                    <button className="flex-1 neo-raised p-4 rounded-2xl flex flex-col items-center gap-2 neo-pressed bg-surface">
                        <HeartHandshake size={24} className="text-tertiary" />
                        <span className="text-xs font-bold text-on-surface tracking-tight">Ayudar a Otros</span>
                    </button>
                </div>
            </div>
        </div>
      </main>
    </>
  );
}

function Badge({ icon, title, subtitle, locked }: { icon: React.ReactNode, title: string, subtitle: string, locked?: boolean }) {
  return (
    <div className={`neo-raised bg-surface rounded-2xl p-4 flex flex-col items-center text-center gap-3 ${locked ? 'opacity-50 grayscale' : ''}`}>
        <div className="w-16 h-16 neo-inset rounded-full flex items-center justify-center">
            {icon}
        </div>
        <div>
            <p className="text-xs font-bold leading-tight">{title}</p>
            <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-widest mt-0.5">{subtitle}</p>
        </div>
    </div>
  );
}

function Settings({ onNavigate }: { onNavigate: (s: Screen) => void }) {
  return (
    <>
      <header className="px-6 py-4 flex items-center gap-4 sticky top-0 bg-surface z-10">
        <button onClick={() => onNavigate('profile')} className="w-10 h-10 neo-raised rounded-full flex items-center justify-center text-primary neo-pressed">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold tracking-tight">Configuración Galáctica</h1>
      </header>

      <main className="px-6 pb-12 space-y-8">
        <section className="flex flex-col items-center gap-4 py-4">
            <div className="relative">
                <div className="w-32 h-32 rounded-full neo-raised p-1.5 bg-surface">
                    <img src={IMAGES.AVATAR_CHROME} className="w-full h-full rounded-full object-cover" alt="User" />
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-surface neo-raised flex items-center justify-center text-primary neo-pressed border-4 border-surface">
                    <Camera size={18} />
                </button>
            </div>
            <div className="text-center">
                <h2 className="text-lg font-bold">Commander Coder</h2>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Nivel 42 · Explorador</p>
            </div>
        </section>

        <section className="space-y-4">
            <div className="neo-raised bg-surface rounded-2xl p-6 space-y-5">
                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest block">Elige tu Avatar</span>
                <div className="grid grid-cols-4 gap-4">
                    <div className="aspect-square rounded-xl neo-inset p-1 ring-2 ring-primary">
                        <img src={IMAGES.AVATAR_GIRL} className="w-full h-full rounded-lg object-cover" alt="Girl Avatar" />
                    </div>
                    <div className="aspect-square rounded-xl neo-raised p-1 neo-pressed overflow-hidden">
                        <img src={IMAGES.AVATAR_GUY} className="w-full h-full rounded-lg object-cover" alt="Guy Avatar" />
                    </div>
                    <div className="aspect-square rounded-xl neo-raised p-1 neo-pressed overflow-hidden">
                        <img src={IMAGES.HELMET_ICON} className="w-full h-full rounded-lg object-cover" alt="Helmet" />
                    </div>
                    <div className="aspect-square rounded-xl neo-raised flex items-center justify-center text-on-surface-variant/40 neo-pressed">
                        <LayoutGrid size={20} />
                    </div>
                </div>
            </div>
        </section>

        <section className="space-y-4">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest block px-2">Biografía de Misión</span>
            <div className="neo-inset p-5 rounded-2xl bg-surface/50">
                <textarea 
                  className="w-full bg-transparent border-none focus:ring-0 text-sm text-on-surface leading-normal min-h-[80px]"
                  placeholder="Escribe los detalles de tu transmisión..."
                  defaultValue="Navegando por las nebulosas binarias una línea de código a la vez. Especializándome en componentes React interestelares y acertijos lógicos del espacio profundo."
                />
            </div>
        </section>

        <section className="space-y-4">
            <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest block px-2">Sincronización</span>
            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface neo-raised">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 neo-inset rounded-xl flex items-center justify-center text-tertiary">
                            <RefreshCw size={20} />
                        </div>
                        <div>
                            <p className="font-bold text-sm">Protocolo en la Nube</p>
                            <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-widest mt-0.5">Sincronizar entre galaxias</p>
                        </div>
                    </div>
                    <div className="w-12 h-6 rounded-full neo-inset relative p-1 flex items-center justify-end bg-surface">
                        <div className="w-4 h-4 rounded-full bg-primary shadow-sm" />
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface neo-raised">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 neo-inset rounded-xl flex items-center justify-center text-primary">
                            <Terminal size={20} />
                        </div>
                        <div>
                            <p className="font-bold text-sm">Vínculo con GitHub</p>
                            <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-widest mt-0.5">@commander_coder conectado</p>
                        </div>
                    </div>
                    <button className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg neo-raised text-error neo-pressed">Desvincular</button>
                </div>
            </div>
        </section>

        <div className="grid grid-cols-2 gap-4 pb-4">
            <button className="w-full py-4 rounded-2xl neo-raised font-bold text-sm text-on-surface-variant neo-pressed">Reiniciar</button>
            <button className="w-full py-4 rounded-2xl neo-raised font-bold text-sm text-primary neo-pressed">Guardar</button>
        </div>

        <button className="w-full py-4 rounded-2xl neo-raised bg-surface text-error font-bold text-sm flex items-center justify-center gap-2 neo-pressed">
            <Trash2 size={18} />
            Desactivar Cuenta
        </button>
      </main>
    </>
  );
}
