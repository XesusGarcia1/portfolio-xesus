import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'

// Enlaces oficiales de Windows PC (Itch.io y Game Jolt)
const PC_ITCHIO_URL = 'https://xevorastudio.itch.io/silent-decay'
const PC_GAMEJOLT_URL = 'https://gamejolt.com/games/silent-decay/1100243'

// Enlaces oficiales de la Beta Cerrada de Android en Google Play Store
const ANDROID_BETA_GROUP_URL = 'https://groups.google.com/g/silent-decay-beta'
const ANDROID_PLAYSTORE_TESTING_URL = 'https://play.google.com/apps/testing/com.xevorastudios.silentdecay'

// URL de la Base de Datos en tiempo real de Firebase de Google del usuario
const FIREBASE_DB_URL = 'https://silent-decay-default-rtdb.firebaseio.com/downloads.json'

export default function UnityGameProject() {
    const { t } = useTranslation()
    const [selectedMap, setSelectedMap] = useState('Hospital')
    const [selectedImage, setSelectedImage] = useState(null)

    // Estados para el Modal Beta Cerrada (Android) y Contador de Descargas
    const [androidBetaModalOpen, setAndroidBetaModalOpen] = useState(false)
    const [betaStep1Done, setBetaStep1Done] = useState(false)
    const [downloadCounts, setDownloadCounts] = useState(() => {
        const savedPc = parseInt(localStorage.getItem('sd_downloads_pc') || '17', 10)
        const savedAndroid = parseInt(localStorage.getItem('sd_downloads_android') || '14', 10)
        return { pc: savedPc, android: savedAndroid }
    })

    // Cargar y sincronizar el contador de descargas global en tiempo real desde Firebase
    useEffect(() => {
        fetch(FIREBASE_DB_URL)
            .then(res => res.json())
            .then(data => {
                if (data && typeof data.pc === 'number' && typeof data.android === 'number') {
                    setDownloadCounts({ pc: data.pc, android: data.android })
                    localStorage.setItem('sd_downloads_pc', data.pc.toString())
                    localStorage.setItem('sd_downloads_android', data.android.toString())
                }
            })
            .catch(() => { })
    }, [])

    const handlePcStoreClick = () => {
        // Evitar duplicar el contador si el usuario pulsa varias veces en la misma sesión
        if (sessionStorage.getItem('sd_pc_counted')) return
        sessionStorage.setItem('sd_pc_counted', 'true')

        setDownloadCounts(prev => {
            const newPc = prev.pc + 1
            localStorage.setItem('sd_downloads_pc', newPc.toString())

            fetch(FIREBASE_DB_URL, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pc: newPc })
            }).catch(() => { })

            return { ...prev, pc: newPc }
        })
    }

    const handleOpenAndroidBeta = () => {
        setAndroidBetaModalOpen(true)
    }

    const handleAndroidBetaDownload = () => {
        // Evitar duplicar el contador si el usuario pulsa varias veces en la misma sesión
        if (sessionStorage.getItem('sd_beta_android_counted')) return
        sessionStorage.setItem('sd_beta_android_counted', 'true')

        setDownloadCounts(prev => {
            const newAndroid = prev.android + 1
            localStorage.setItem('sd_downloads_android', newAndroid.toString())

            fetch(FIREBASE_DB_URL, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ android: newAndroid })
            }).catch(() => { })

            return { ...prev, android: newAndroid }
        })
    }

    const enemies = [
        { key: 'amalgam', emoji: '👹' },
        { key: 'phenomen', emoji: '🌀' },
        { key: 'replica', emoji: '🗣️' }
    ]

    const techAreas = [
        { key: 'ai', icon: '🤖' },
        { key: 'world', icon: '🗺️' },
        { key: 'gameplay', icon: '⚡' },
        { key: 'ui', icon: '🖥️' }
    ]

    // Configuración de la multimedia por mapa
    const mapsData = {
        'Hospital': {
            video: '/image/silent-decay/Hospital/hospital-video.mp4',
            images: [
                '/image/silent-decay/Hospital/hospital-1.png',
                '/image/silent-decay/Hospital/hospital-2.png',
                '/image/silent-decay/Hospital/hospital-3.png'
            ],
            desc: t('projects.items.silent_decay.maps.hospital.desc')
        },
        'Industrial Depot': {
            video: '/image/silent-decay/Industrial Depot/industrial-video.mp4',
            images: [
                '/image/silent-decay/Industrial Depot/industrial-1.png',
                '/image/silent-decay/Industrial Depot/industrial-2.png',
                '/image/silent-decay/Industrial Depot/industrial-3.png',
                '/image/silent-decay/Industrial Depot/industrial-4.png'
            ],
            desc: t('projects.items.silent_decay.maps.industrial.desc')
        },
        'Tunnels': {
            video: '/image/silent-decay/Tunnels/tunnels-video.mp4',
            images: [
                '/image/silent-decay/Tunnels/tunnels-1.png',
                '/image/silent-decay/Tunnels/tunnels-2.png',
                '/image/silent-decay/Tunnels/tunnels-3.png',
                '/image/silent-decay/Tunnels/tunnels-4.png'
            ],
            desc: t('projects.items.silent_decay.maps.tunnels.desc')
        }
    }

    return (
        <section className="relative overflow-hidden min-h-screen">
            {/* 1. HERO BANNER INMERSIVO (Video de Fondo) */}
            <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden flex items-end">
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    loop
                    muted
                    autoPlay
                    playsInline
                >
                    <source src="/image/silent-decay/Menu/menu-video.mp4" type="video/mp4" />
                </video>
                {/* Degradados oscuros de superposición */}
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/70 to-zinc-950" />
                <div className="absolute inset-0 bg-linear-to-r from-zinc-950 via-transparent to-zinc-950/20" />

                <div className="relative z-10 max-w-5xl mx-auto w-full px-4 pb-10">
                    <a href="/proyectos" className="text-zinc-500 hover:text-purple-400 text-sm flex items-center gap-2 mb-4 transition w-fit">
                        {t('projects.back_to_projects')}
                    </a>
                    <h1 className="text-4xl md:text-6xl font-extrabold bg-linear-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent inline-block mb-2">
                        {t('projects.items.silent_decay.title')}
                    </h1>
                    <p className="text-purple-400 text-xs md:text-sm font-semibold uppercase tracking-widest">
                        {t('projects.items.silent_decay.subtitle')}
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8 space-y-16">

                {/* 2. PRIMER TEASER OFICIAL (Con sonido) */}
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[11px] font-bold uppercase tracking-wider">
                            <span>🎬</span>
                            <span>{t('projects.items.silent_decay.teaser_badge')}</span>
                        </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold mb-3 text-white">
                        {t('projects.items.silent_decay.teaser_title')}
                    </h2>
                    <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                        {t('projects.items.silent_decay.teaser_desc')}
                    </p>
                    <div className="rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl shadow-purple-950/30 bg-zinc-950 aspect-video relative group">
                        <video
                            className="w-full h-full object-cover"
                            controls
                            playsInline
                            preload="metadata"
                        >
                            <source src="/image/silent-decay/Teaser/teaser-video.mp4#t=0.1" type="video/mp4" />
                            Tu navegador no soporta el elemento de video.
                        </video>
                        <div className="absolute top-4 right-4 z-10 pointer-events-none">
                            <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-[10px] text-purple-300 border border-purple-500/30 font-semibold">
                                🔊 {t('projects.items.silent_decay.teaser_audio_tag')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* 3. REPRODUCTOR DE MENÚ PRINCIPAL (Con sonido) */}
                <div>
                    <h2 className="text-xl md:text-2xl font-bold mb-4 text-white">
                        {t('projects.items.silent_decay.menu_audio_title')}
                    </h2>
                    <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                        {t('projects.items.silent_decay.menu_audio_desc')}
                    </p>
                    <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950 aspect-video relative group">
                        <video
                            className="w-full h-full object-cover"
                            controls
                            poster="/gamePreview/thumbnail.jpg"
                        >
                            <source src="/image/silent-decay/Menu/menu-video.mp4" type="video/mp4" />
                            Tu navegador no soporta el elemento de video.
                        </video>
                        <div className="absolute top-4 right-4 z-10">
                            <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] text-purple-300 border border-purple-500/20 font-semibold">
                                {t('projects.items.silent_decay.wip')}
                            </span>
                        </div>
                    </div>
                </div>

                {/* 3. BARRA DE PROGRESO DE DESARROLLO */}
                <div className="bg-zinc-950 border border-zinc-850 p-6 md:p-8 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 blur-[80px] -mr-20 -mt-20 rounded-full" />
                    <div className="relative z-10 space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                            <div>
                                <h3 className="font-bold text-white text-lg">
                                    {t('projects.items.silent_decay.progress_title')}
                                </h3>
                                <p className="text-xs text-zinc-500">
                                    {t('projects.items.silent_decay.progress_subtitle')}
                                </p>
                            </div>
                            <div className="text-right">
                                <span className="text-3xl font-extrabold text-purple-400">80%</span>
                            </div>
                        </div>
                        <div className="w-full h-4 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 p-0.5">
                            <div
                                className="h-full bg-linear-to-r from-purple-600 to-indigo-500 rounded-full relative"
                                style={{ width: '80%' }}
                            >
                                <div className="absolute inset-0 bg-white/10 animate-pulse" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. SECCIÓN DEMO PC & BETA CERRADA ANDROID (Google Play + Captcha PC + Contador) */}
                <div className="bg-linear-to-b from-zinc-950 via-purple-950/10 to-zinc-950 border border-purple-500/20 rounded-3xl p-6 md:p-8 relative overflow-hidden">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-800/80 pb-6">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold uppercase tracking-wider">
                                    {t('projects.items.silent_decay.demo.badge')}
                                </span>
                            </div>
                            <h2 className="text-2xl font-extrabold text-white">{t('projects.items.silent_decay.demo.title')}</h2>
                            <p className="text-zinc-400 text-xs md:text-sm">{t('projects.items.silent_decay.demo.subtitle')}</p>
                        </div>

                        {/* Contador Global de Descargas */}
                        <div className="flex items-center gap-3 bg-zinc-900/90 border border-zinc-800 px-4 py-2.5 rounded-2xl w-fit">
                            <span className="text-2xl">📥</span>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">
                                    {t('projects.items.silent_decay.demo.total_downloads')}
                                </p>
                                <p className="text-lg font-black text-purple-400 leading-none">
                                    {downloadCounts.pc + downloadCounts.android} <span className="text-xs font-normal text-zinc-400">{t('projects.items.silent_decay.demo.downloads_unit')}</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Tarjetas de Descarga (PC / Android Beta Cerrada) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Windows PC (Itch.io & Game Jolt) */}
                        <div className="bg-zinc-900/70 border border-purple-500/30 hover:border-purple-400/60 transition duration-300 rounded-2xl p-6 flex flex-col justify-between space-y-4 group">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-3xl">💻</span>
                                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                                        {t('projects.items.silent_decay.demo.pc_badge')}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition">
                                    {t('projects.items.silent_decay.demo.pc_title')}
                                </h3>
                                <p className="text-xs text-zinc-400 leading-relaxed">
                                    {t('projects.items.silent_decay.demo.pc_desc')}
                                </p>

                                {/* Botones de tiendas PC */}
                                <div className="space-y-2 pt-1">
                                    <a
                                        href={PC_ITCHIO_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={handlePcStoreClick}
                                        className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-between shadow-lg shadow-purple-600/20"
                                    >
                                        <span className="flex items-center gap-2">
                                            <span>🛒</span>
                                            <span>{t('projects.items.silent_decay.demo.pc_itchio_btn')}</span>
                                        </span>
                                        <span>↗</span>
                                    </a>
                                    <a
                                        href={PC_GAMEJOLT_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={handlePcStoreClick}
                                        className="w-full py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 text-xs font-bold rounded-xl transition flex items-center justify-between"
                                    >
                                        <span className="flex items-center gap-2">
                                            <span>⚡</span>
                                            <span>{t('projects.items.silent_decay.demo.pc_gamejolt_btn')}</span>
                                        </span>
                                        <span>↗</span>
                                    </a>
                                </div>
                            </div>

                            <div className="pt-2 flex items-center justify-between border-t border-zinc-850">
                                <span className="text-xs text-zinc-500 font-mono">
                                    {downloadCounts.pc} {t('projects.items.silent_decay.demo.downloads_unit')}
                                </span>
                                <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                                    Windows 64-bit
                                </span>
                            </div>
                        </div>

                        {/* Android Beta Cerrada (Google Play Store) */}
                        <div className="bg-zinc-900/70 border border-emerald-500/30 hover:border-emerald-400/60 transition duration-300 rounded-2xl p-6 flex flex-col justify-between space-y-4 group relative overflow-hidden">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-3xl">📱</span>
                                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        {t('projects.items.silent_decay.demo.android_badge')}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                                    {t('projects.items.silent_decay.demo.android_title')}
                                </h3>
                                <p className="text-xs text-zinc-400 leading-relaxed">
                                    {t('projects.items.silent_decay.demo.android_desc')}
                                </p>
                                <p className="text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-2.5 py-1.5">
                                    ⚠️ {t('projects.items.silent_decay.demo.android_gmail_note')}
                                </p>
                            </div>

                            <div className="pt-2 flex items-center justify-between border-t border-zinc-850">
                                <span className="text-xs text-zinc-500 font-mono">
                                    {downloadCounts.android} {t('projects.items.silent_decay.demo.downloads_unit')}
                                </span>
                                <button
                                    onClick={handleOpenAndroidBeta}
                                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer"
                                >
                                    <span>{t('projects.items.silent_decay.demo.android_join_btn')}</span>
                                    <span>➔</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 5. EXPLORADOR INTERACTIVO DE MAPAS (Hospital, Industrial, Tunnels) */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">
                        {t('projects.items.silent_decay.maps_title')}
                    </h2>

                    {/* Botones selectores de mapas */}
                    <div className="flex border-b border-zinc-800 gap-4 mb-8">
                        {Object.keys(mapsData).map(mapName => (
                            <button
                                key={mapName}
                                onClick={() => setSelectedMap(mapName)}
                                className={`pb-3 text-sm font-semibold transition-all duration-300 border-b-2 px-1 ${selectedMap === mapName
                                    ? 'border-purple-500 text-purple-400'
                                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                                    }`}
                            >
                                {mapName}
                            </button>
                        ))}
                    </div>

                    {/* Contenido del mapa seleccionado */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Video del mapa */}
                        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-zinc-850 bg-zinc-900 aspect-video relative">
                            <video
                                key={selectedMap} // Fuerza la recarga al cambiar de mapa
                                className="w-full h-full object-cover"
                                controls
                                loop
                                muted
                                autoPlay
                                playsInline
                            >
                                <source src={mapsData[selectedMap].video} type="video/mp4" />
                            </video>
                        </div>

                        {/* Descripción e imágenes */}
                        <div className="lg:col-span-5 space-y-4">
                            <h3 className="text-lg font-bold text-white">{selectedMap}</h3>
                            <p className="text-zinc-400 text-xs leading-relaxed">
                                {mapsData[selectedMap].desc}
                            </p>

                            <div>
                                <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                                    {t('projects.items.silent_decay.screenshots_title')}
                                </h4>
                                <div className="grid grid-cols-2 gap-2">
                                    {mapsData[selectedMap].images.map((img, index) => (
                                        <div
                                            key={index}
                                            onClick={() => setSelectedImage(img)}
                                            className="aspect-video rounded-lg overflow-hidden border border-zinc-850 bg-zinc-900 cursor-pointer group"
                                        >
                                            <img
                                                src={img}
                                                alt={`${selectedMap} Screenshot ${index + 1}`}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 6. CORE DESIGN (Enemigos) */}
                <div>
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <h2 className="text-2xl font-bold text-white mb-3">
                            {t('projects.items.silent_decay.core_design_title')}
                        </h2>
                        <p className="text-sm text-purple-400 italic">
                            {t('projects.items.silent_decay.core_design_desc')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {enemies.map(enemy => (
                            <div key={enemy.key} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-850 hover:border-purple-500/20 transition duration-300">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-2xl">{enemy.emoji}</span>
                                    <h3 className="font-bold text-white text-lg">
                                        {t(`projects.items.silent_decay.enemies.${enemy.key}.name`)}
                                    </h3>
                                </div>
                                <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                                    {t(`projects.items.silent_decay.enemies.${enemy.key}.desc`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 7. DESARROLLO TÉCNICO */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">
                        {t('projects.items.silent_decay.technical_title')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {techAreas.map(area => (
                            <div key={area.key} className="p-6 rounded-2xl bg-zinc-950 border border-zinc-850 flex gap-4">
                                <div className="text-2xl p-3 bg-zinc-900 border border-zinc-800 rounded-xl h-fit">
                                    {area.icon}
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-bold text-white text-base">
                                        {t(`projects.items.silent_decay.technical_areas.${area.key}.title`)}
                                    </h3>
                                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                                        {t(`projects.items.silent_decay.technical_areas.${area.key}.desc`)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 8. FICHA TÉCNICA Y HABILIDADES */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-900 pt-12">
                    <div className="col-span-2">
                        <h2 className="text-xl font-bold mb-4 text-white">
                            {t('projects.items.silent_decay.about_title')}
                        </h2>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                            {t('projects.items.silent_decay.about_p1')}
                        </p>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            {t('projects.items.silent_decay.about_p2')}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                                {t('projects.items.silent_decay.technologies')}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {['Unity 6', 'C#', 'NavMesh', 'FSM AI', 'Urp Shader'].map(tech => (
                                    <span key={tech} className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                                {t('projects.items.silent_decay.skills')}
                            </h3>
                            <ul className="text-xs text-zinc-400 space-y-2">
                                {t('projects.items.silent_decay.skills_items', { returnObjects: true }).map((skill, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* 9. CTA FINAL */}
                <div className="bg-linear-to-r from-zinc-950 to-zinc-900 rounded-3xl p-8 text-center border border-zinc-850">
                    <h3 className="text-lg font-semibold mb-2">{t('projects.items.silent_decay.cta_title')}</h3>
                    <p className="text-sm text-zinc-400 mb-6">{t('projects.items.silent_decay.cta_desc')}</p>
                    <a
                        href="/contacto"
                        className="inline-block px-6 py-2.5 bg-white text-zinc-950 rounded-xl font-bold hover:bg-zinc-200 transition text-xs"
                    >
                        {t('projects.items.silent_decay.cta_button')}
                    </a>
                </div>
            </div>

            {/* MODAL BETA CERRADA ANDROID (Google Play Store) */}
            <AnimatePresence>
                {androidBetaModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setAndroidBetaModalOpen(false)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto relative shadow-2xl space-y-5"
                        >
                            <button
                                onClick={() => setAndroidBetaModalOpen(false)}
                                aria-label="Close"
                                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition text-lg cursor-pointer"
                            >
                                ✕
                            </button>

                            {/* Encabezado del Modal */}
                            <div className="space-y-2 pr-6">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    {t('projects.items.silent_decay.demo.android_badge')}
                                </span>
                                <h3 className="font-extrabold text-white text-xl leading-tight">
                                    {t('projects.items.silent_decay.demo.beta_modal.title')}
                                </h3>
                                <p className="text-xs text-zinc-400 leading-relaxed">
                                    {t('projects.items.silent_decay.demo.beta_modal.subtitle')}
                                </p>
                            </div>

                            {/* Aviso importante sobre cuenta Gmail */}
                            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3.5 flex items-start gap-3">
                                <span className="text-lg leading-none mt-0.5">⚠️</span>
                                <p className="text-xs text-amber-200 leading-relaxed">
                                    <strong className="font-bold text-amber-300">{t('projects.items.silent_decay.demo.beta_modal.important_label')} </strong>
                                    {t('projects.items.silent_decay.demo.beta_modal.important_desc')}
                                </p>
                            </div>

                            {/* Pasos de instalación */}
                            <div className="space-y-3">
                                {/* PASO 1: Google Groups */}
                                <div className={`rounded-2xl p-4 border transition ${betaStep1Done
                                    ? 'bg-emerald-950/20 border-emerald-500/40'
                                    : 'bg-zinc-900/80 border-zinc-800'
                                    }`}>
                                    <div className="flex items-center justify-between gap-2 mb-1.5">
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${betaStep1Done
                                            ? 'bg-emerald-500/20 text-emerald-300'
                                            : 'bg-purple-500/20 text-purple-300'
                                            }`}>
                                            {betaStep1Done ? '✓ ' : ''}{t('projects.items.silent_decay.demo.beta_modal.step1_badge')}
                                        </span>
                                    </div>
                                    <h4 className="text-sm font-bold text-white mb-1">
                                        {t('projects.items.silent_decay.demo.beta_modal.step1_title')}
                                    </h4>
                                    <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                                        {t('projects.items.silent_decay.demo.beta_modal.step1_desc')}
                                    </p>
                                    <a
                                        href={ANDROID_BETA_GROUP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setBetaStep1Done(true)}
                                        className="w-full py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
                                    >
                                        <span>👥 {t('projects.items.silent_decay.demo.beta_modal.step1_btn')}</span>
                                        <span>↗</span>
                                    </a>
                                </div>

                                {/* PASO 2: Google Play Store Testing */}
                                <div className={`rounded-2xl p-4 border transition ${betaStep1Done
                                    ? 'bg-zinc-900/90 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                                    : 'bg-zinc-900/80 border-zinc-800'
                                    }`}>
                                    <div className="flex items-center justify-between gap-2 mb-1.5">
                                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300">
                                            {t('projects.items.silent_decay.demo.beta_modal.step2_badge')}
                                        </span>
                                    </div>
                                    <h4 className="text-sm font-bold text-white mb-1">
                                        {t('projects.items.silent_decay.demo.beta_modal.step2_title')}
                                    </h4>
                                    <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                                        {t('projects.items.silent_decay.demo.beta_modal.step2_desc')}
                                    </p>
                                    <a
                                        href={ANDROID_PLAYSTORE_TESTING_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={handleAndroidBetaDownload}
                                        className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25"
                                    >
                                        <span>▶ {t('projects.items.silent_decay.demo.beta_modal.step2_btn')}</span>
                                        <span>↗</span>
                                    </a>
                                </div>
                            </div>

                            {/* Guía de apoyo durante los 14 días */}
                            <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-4 space-y-2.5">
                                <h4 className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                                    <span>🙏</span>
                                    <span>{t('projects.items.silent_decay.demo.beta_modal.help_title')}</span>
                                </h4>
                                <ul className="space-y-1.5 text-xs text-zinc-300">
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 font-bold">✓</span>
                                        <span>{t('projects.items.silent_decay.demo.beta_modal.help_1')}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 font-bold">✓</span>
                                        <span>{t('projects.items.silent_decay.demo.beta_modal.help_2')}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-emerald-400 font-bold">✓</span>
                                        <span>
                                            {t('projects.items.silent_decay.demo.beta_modal.help_3')}{' '}
                                            <a href="/contacto" className="text-purple-400 hover:text-purple-300 underline font-semibold">
                                                {t('projects.items.silent_decay.demo.beta_modal.contact_link')}
                                            </a>
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* MODAL DE IMÁGENES A PANTALLA COMPLETA */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out"
                    >
                        <motion.img
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            src={selectedImage}
                            alt="Screenshot Fullscreen"
                            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-zinc-800"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
