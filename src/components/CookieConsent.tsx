
import React, { useState, useEffect } from 'react';
import { Cookie, Settings, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader,
  DialogTitle,
  DialogTrigger 
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type CookieType = {
  id: string;
  name: string;
  description: string;
  necessary: boolean;
};

const cookieTypes: CookieType[] = [
  {
    id: 'necessary',
    name: 'Notwendige Cookies',
    description: 'Diese Cookies sind für das Funktionieren der Website unbedingt erforderlich und können nicht deaktiviert werden.',
    necessary: true
  },
  {
    id: 'analytics',
    name: 'Analytische Cookies',
    description: 'Diese Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren, indem sie Informationen anonym sammeln und melden.',
    necessary: false
  },
  {
    id: 'marketing',
    name: 'Marketing Cookies',
    description: 'Diese Cookies werden verwendet, um Besucher auf Websites zu verfolgen und gezielte Werbung zu schalten.',
    necessary: false
  }
];

const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [cookieSettings, setCookieSettings] = useState<Record<string, boolean>>(
    cookieTypes.reduce((acc, cookie) => ({ ...acc, [cookie.id]: cookie.necessary }), {})
  );

  useEffect(() => {
    // Check if user has already made cookie choices
    const savedConsent = localStorage.getItem('cookie-consent');
    if (!savedConsent) {
      // Show banner after short delay
      const timer = setTimeout(() => setShowBanner(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = cookieTypes.reduce((acc, cookie) => ({
      ...acc,
      [cookie.id]: true
    }), {});
    
    setCookieSettings(allAccepted);
    localStorage.setItem('cookie-consent', JSON.stringify(allAccepted));
    setShowBanner(false);
    
    // Here you would integrate with your actual cookie consent management system
    console.log('All cookies accepted:', allAccepted);
  };

  const handleSaveSettings = () => {
    localStorage.setItem('cookie-consent', JSON.stringify(cookieSettings));
    setShowBanner(false);
    setOpen(false);
    
    // Here you would integrate with your actual cookie consent management system
    console.log('Cookie settings saved:', cookieSettings);
  };

  const handleCookieToggle = (id: string, value: boolean) => {
    setCookieSettings(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleRejectAll = () => {
    const onlyNecessary = cookieTypes.reduce((acc, cookie) => ({
      ...acc,
      [cookie.id]: cookie.necessary
    }), {});
    
    setCookieSettings(onlyNecessary);
    localStorage.setItem('cookie-consent', JSON.stringify(onlyNecessary));
    setShowBanner(false);
    
    // Here you would integrate with your actual cookie consent management system
    console.log('Non-essential cookies rejected:', onlyNecessary);
  };

  const handleOpenSettings = () => {
    setOpen(true);
    setShowBanner(false);
  };

  return (
    <>
      {/* Cookie Banner */}
      {showBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-card border-t border-border shadow-lg animate-fade-in">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Cookie className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <p className="text-sm text-muted-foreground">
                Diese Website verwendet Cookies, um Ihr Erlebnis zu verbessern. 
                <a 
                  href={`${import.meta.env.BASE_URL}privacy`} 
                  className="underline text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 ml-1"
                >
                  Mehr erfahren
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRejectAll}
                className="whitespace-nowrap"
              >
                Ablehnen
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleOpenSettings}
                className="whitespace-nowrap"
              >
                <Settings className="mr-1 h-4 w-4" />
                Einstellungen
              </Button>
              <Button
                size="sm"
                onClick={handleAcceptAll}
                className="whitespace-nowrap bg-blue-600 hover:bg-blue-700"
              >
                <Check className="mr-1 h-4 w-4" />
                Alle akzeptieren
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Cookie Settings Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Cookie className="h-5 w-5" />
              Cookie-Einstellungen
            </DialogTitle>
            <DialogDescription>
              Hier können Sie Ihre Cookie-Präferenzen personalisieren. Notwendige Cookies können nicht deaktiviert werden.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="settings">
            <TabsList className="grid grid-cols-2 mb-4">
              <TabsTrigger value="settings">Einstellungen</TabsTrigger>
              <TabsTrigger value="info">Cookie-Information</TabsTrigger>
            </TabsList>
            
            <TabsContent value="settings" className="space-y-4">
              {cookieTypes.map((cookie) => (
                <div 
                  key={cookie.id}
                  className={cn(
                    "flex items-center justify-between py-3 px-4 border rounded-lg",
                    cookie.necessary ? "border-blue-200 dark:border-blue-900/40 bg-blue-50/30 dark:bg-blue-900/10" : "border-border"
                  )}
                >
                  <div>
                    <h4 className="font-medium text-foreground">{cookie.name}</h4>
                    <p className="text-sm text-muted-foreground">{cookie.description}</p>
                    {cookie.necessary && (
                      <span className="inline-block mt-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full px-2 py-0.5">
                        Erforderlich
                      </span>
                    )}
                  </div>
                  <Switch 
                    checked={cookieSettings[cookie.id]} 
                    onCheckedChange={(checked) => handleCookieToggle(cookie.id, checked)}
                    disabled={cookie.necessary}
                    aria-label={`${cookie.name} ${cookie.necessary ? '(erforderlich)' : ''}`}
                  />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="info">
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h3 className="font-medium mb-2">Was sind Cookies?</h3>
                  <p className="text-sm text-muted-foreground">
                    Cookies sind kleine Textdateien, die auf Ihrem Computer gespeichert werden, wenn Sie eine Website besuchen. 
                    Sie werden häufig verwendet, um Websites effizienter funktionieren zu lassen, sowie um Informationen für die 
                    Websiteinhaber bereitzustellen.
                  </p>
                </div>
                
                <div className="border-b pb-3">
                  <h3 className="font-medium mb-2">Wie verwenden wir Cookies?</h3>
                  <p className="text-sm text-muted-foreground">
                    Wir verwenden Cookies, um zu verstehen, wie Besucher unsere Website nutzen, damit wir das Benutzererlebnis verbessern können. 
                    Wir verwenden auch Cookies von Drittanbietern, um Ihre Benutzererfahrung auf unserer Website zu verbessern, 
                    personalisierte Inhalte bereitzustellen und Websitebesuche zu analysieren.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Cookie-Richtlinie</h3>
                  <p className="text-sm text-muted-foreground">
                    Für weitere Details über die von uns verwendeten Cookies und wie wir Ihre persönlichen Daten verarbeiten, 
                    lesen Sie bitte unsere <a href={`${import.meta.env.BASE_URL}privacy`} className="text-blue-600 dark:text-blue-400 underline">Datenschutzerklärung</a>.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="flex flex-col sm:flex-row-reverse gap-2 sm:gap-0">
            <Button onClick={handleSaveSettings}>
              <Check className="mr-1 h-4 w-4" />
              Einstellungen speichern
            </Button>
            <Button variant="outline" onClick={handleAcceptAll} className="sm:mr-2">
              Alle akzeptieren
            </Button>
            <Button 
              variant="ghost" 
              onClick={handleRejectAll} 
              className="sm:mr-auto"
            >
              Nur erforderliche
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Settings Button (always visible in footer or corner) */}
      <div className="fixed bottom-4 right-4 z-20">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpen(true)}
          className="rounded-full h-10 w-10 p-0 shadow-md bg-background/70 backdrop-blur-sm border-border hover:bg-background overflow-hidden"
          aria-label="Cookie-Einstellungen"
        >
          <Cookie className="h-5 w-5" />
        </Button>
      </div>
    </>
  );
};

export default CookieConsent;
