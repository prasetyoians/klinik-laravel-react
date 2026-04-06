import { Link, usePage } from '@inertiajs/react';
import { LayoutGrid, Users } from 'lucide-react';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export function AppSidebar() {
    // ✅ HARUS DI DALAM COMPONENT
    const { auth } = usePage().props as any;
    const user = auth?.user;
    const roles = user?.roles || [];

    const isAdmin = roles.includes('admin');
    const isOperator = roles.includes('operator');

    // 🔹 GROUPING MANUAL
    const dashboardItems: NavItem[] = [
        { title: 'Dashboard Pelayanan', href: dashboard(), icon: LayoutGrid },
        { title: 'Dashboard Dokter', href: '/dashboard/dokter', icon: LayoutGrid },
        { title: 'Dashboard Perawat', href: '/dashboard/perawat', icon: LayoutGrid },
    ];

    const pasienItems: NavItem[] = [
        { title: 'Dashboard Pasien', href: '/pasien/dashboard', icon: Users },
        { title: 'Master Pasien', href: '/pasien', icon: Users },
    ];

    const pelayananItems: NavItem[] = [
        { title: 'Pendaftaran (Rawat Jalan)', href: '/pendaftaran' },
        { title: 'JKN Mobile', href: '/pelayanan/jkn' },
        { title: 'Website Online', href: '/pelayanan/web' },
    ];

    const labItems: NavItem[] = [
        { title: 'Order Lab', href: '/lab/order' },
        { title: 'Hasil Lab', href: '/lab/hasil' },
    ];

    const radiologiItems: NavItem[] = [
        { title: 'Order Radiologi', href: '/radiologi/order' },
        { title: 'Hasil Radiologi', href: '/radiologi/hasil' },
    ];

    const farmasiItems: NavItem[] = [
        { title: 'Peresepan', href: '/farmasi/resep' },
        { title: 'Apotek', href: '/farmasi/apotek' },
        { title: 'Gudang Obat', href: '/farmasi/gudang' },
        { title: 'Master Obat', href: '/farmasi/master' },
    ];

    const laporanItems: NavItem[] = [
        { title: 'Laporan Harian', href: '/laporan/harian' },
        { title: 'Laporan Bulanan', href: '/laporan/bulanan' },
        { title: 'Laporan Tahunan', href: '/laporan/tahunan' },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <div className="h-full pt-1 px-2 pb-2 flex flex-col">
                
                <div className="flex flex-col h-full rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
                    
                    {/* HEADER */}
                    <SidebarHeader className="bg-gradient-to-r from-indigo-600 to-blue-500 p-4">
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton size="lg" asChild className="hover:bg-white/10 rounded-lg transition">
                                    <Link href={dashboard()}>
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-white/20 rounded-md flex items-center justify-center text-white font-bold">
                                                K
                                            </div>

                                            <span className="text-lg font-extrabold text-white tracking-wide">
                                                Klinik<span className="text-yellow-300">SEHAT</span>
                                            </span>
                                        </div>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarHeader>

                    {/* CONTENT */}
                    <SidebarContent className="p-3 flex-1 overflow-y-auto">

                        {/* ================= ADMIN ================= */}
                        {isAdmin && (
                            <>
                                <p className="px-3 pt-2 text-xs font-semibold text-slate-400 uppercase">
                                    Menu Utama
                                </p>
                                <NavMain items={dashboardItems} />
                                <NavMain items={pasienItems} />
                                <NavMain items={pelayananItems} />

                                <p className="px-3 pt-4 text-xs font-semibold text-slate-400 uppercase">
                                    Penunjang
                                </p>
                                <NavMain items={labItems} />
                                <NavMain items={radiologiItems} />

                                <p className="px-3 pt-4 text-xs font-semibold text-slate-400 uppercase">
                                    Farmasi
                                </p>
                                <NavMain items={farmasiItems} />

                                <p className="px-3 pt-4 text-xs font-semibold text-slate-400 uppercase">
                                    Report
                                </p>
                                <NavMain items={laporanItems} />
                            </>
                        )}

                        {/* ================= OPERATOR ================= */}
                        {isOperator && (
                            <>
                                <p className="px-3 pt-2 text-xs font-semibold text-slate-400 uppercase">
                                    Menu Utama
                                </p>

                                <NavMain items={[
                                    { title: 'Master Pasien', href: '/pasien', icon: Users },
                                ]} />

                                <NavMain items={[
                                    { title: 'Pendaftaran (Rawat Jalan)', href: '/pendaftaran' },
                                ]} />
                            </>
                        )}

                    </SidebarContent>

                    {/* FOOTER */}
                    <SidebarFooter className="border-t border-slate-200 p-3">
                        <NavFooter items={[]} className="mt-auto" />
                        <NavUser />
                    </SidebarFooter>

                </div>

            </div>
        </Sidebar>
    );
}