import { Outlet } from 'react-router-dom';
import { Activity } from 'lucide-react';

const DashboardLayout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary">
            {/* Top navbar */}
            <header className="sticky top-0 z-50 w-full border-b border-border bg-gradient-to-r from-background to-secondary/50 backdrop-blur supports-[backdrop-filter]:bg-background/80">
                <div className="container mx-auto flex h-16 items-center px-4 md:px-8">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-gradient-to-br from-accent to-primary p-2">
                            <Activity className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <div>
                            <span className="text-lg font-bold tracking-tight text-foreground">AISAP Echo Review</span>
                            <p className="text-xs text-muted-foreground">Echocardiography Dashboard</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="container mx-auto px-4 py-8 md:px-8">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="border-t border-border bg-gradient-to-r from-background to-secondary/30 py-6">
                <div className="container mx-auto px-4 md:px-8 text-center text-xs text-muted-foreground">
                    AISAP Echo Study Review Dashboard &copy; {new Date().getFullYear()}
                </div>
            </footer>
        </div>
    );
};

export default DashboardLayout;
