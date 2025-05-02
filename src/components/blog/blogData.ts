
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  imageSrc: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "recent-security-threats",
    title: "Aktuelle Sicherheitsbedrohungen für Unternehmen",
    excerpt: "Ein Überblick über die neuesten Cyberbedrohungen für Unternehmen und was Sie tun können, um die sensiblen Daten Ihres Unternehmens zu schützen.",
    date: "8. April 2023",
    readTime: "6 Min. Lesezeit",
    author: "Sicherheitsexperte",
    category: "Sicherheit",
    imageSrc: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80",
    featured: true
  },
  {
    id: "2",
    title: "Cloud-Lösungen für kleine Unternehmen",
    excerpt: "Wie kleine Unternehmen Cloud-Technologie nutzen können, um Kosten zu senken, die Zusammenarbeit zu verbessern und den Betrieb effizient zu skalieren.",
    date: "22. Februar 2023",
    readTime: "7 Min. Lesezeit",
    author: "Cloud-Spezialist",
    category: "Cloud",
    imageSrc: "https://images.unsplash.com/photo-1544890225-2f3faec4cd60?auto=format&fit=crop&q=80"
  },
  {
    id: "3",
    title: "Die richtigen Komponenten für Ihren PC auswählen",
    excerpt: "Ein umfassender Leitfaden zur Auswahl von Komponenten, die für Ihre spezifischen Computeranforderungen gut zusammenarbeiten.",
    date: "10. März 2023",
    readTime: "6 Min. Lesezeit",
    author: "Hardware-Spezialist",
    category: "Hardware",
    imageSrc: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80"
  },
  {
    id: "4",
    title: "Einrichtung eines sicheren Heimnetzwerks",
    excerpt: "Wesentliche Schritte zur Erstellung einer sicheren und effizienten Heimnetzwerkeinrichtung, die die Geräte und Daten Ihrer Familie schützt.",
    date: "5. April 2023",
    readTime: "8 Min. Lesezeit",
    author: "Netzwerktechniker",
    category: "Netzwerk",
    imageSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80"
  },
  {
    id: "5",
    title: "Essentielle Business-Software in 2023",
    excerpt: "Die unverzichtbaren Software-Tools, die jedes moderne Unternehmen benötigt, um in der heutigen digitalen Landschaft effizient zu arbeiten.",
    date: "18. Mai 2023",
    readTime: "4 Min. Lesezeit",
    author: "Software-Berater",
    category: "Software",
    imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80"
  },
  {
    id: "6",
    title: "Der komplette Leitfaden für IT-Support für Remote-Teams",
    excerpt: "Wie Sie effektiven IT-Support für Remote-Mitarbeiter bereitstellen und die Produktivität in verteilten Arbeitsumgebungen aufrechterhalten können.",
    date: "30. Juni 2023",
    readTime: "9 Min. Lesezeit",
    author: "IT-Manager",
    category: "Support",
    imageSrc: "https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&q=80"
  }
];

export const categories = [
  "Alle",
  "Sicherheit",
  "Cloud",
  "Hardware",
  "Netzwerk",
  "Software",
  "Support"
];
