
export interface BlogPostContent {
  type: "paragraph" | "heading" | "list" | "quote";
  text?: string;
  items?: string[];
  author?: string;
}

export interface BlogPost {
  id?: string;
  title: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  imageSrc: string;
  content: BlogPostContent[];
  relatedPosts?: string[];
}

export type BlogPosts = Record<string, BlogPost>;

export const getBlogPostById = (id: string): BlogPost | undefined => {
  const blogPosts: BlogPosts = {
    // Align IDs with those in blogData.ts
    "recent-security-threats": {
      title: "Aktuelle Sicherheitsbedrohungen für Unternehmen",
      date: "8. April 2023",
      readTime: "6 Min. Lesezeit",
      author: "Sicherheitsexperte",
      category: "Sicherheit",
      imageSrc: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80",
      content: [
        {
          type: "paragraph",
          text: "Ein Überblick über die neuesten Cyberbedrohungen für Unternehmen und was Sie tun können, um die sensiblen Daten Ihres Unternehmens zu schützen."
        },
        {
          type: "heading",
          text: "Aktuelle Bedrohungen"
        },
        {
          type: "list",
          text: "Die wichtigsten Bedrohungen:",
          items: [
            "Ransomware-Angriffe auf kritische Infrastruktur",
            "Phishing-Kampagnen mit COVID-19 Thematik",
            "Supply-Chain-Angriffe auf Software-Lieferketten",
            "Zero-Day-Exploits in weit verbreiteten Anwendungen"
          ]
        },
        {
          type: "paragraph",
          text: "Unternehmen müssen wachsam bleiben und ihre Sicherheitsmaßnahmen kontinuierlich aktualisieren, um mit neuen Bedrohungen Schritt zu halten."
        }
      ],
      relatedPosts: ["2", "4"]
    },
    "tentacular-urutz": {
      title: "PA Rental & Live Sets on Tentacular Urutz Party, Italy",
      date: "April 8, 2023",
      readTime: "6 min read",
      author: "Technical Crew",
      category: "Sound",
      imageSrc: `${import.meta.env.BASE_URL}lovable-uploads/8dced82a-6a2c-48ee-a060-463c28764183.png`,
      content: [
        {
          type: "paragraph",
          text: "Our team recently had the pleasure of providing sound reinforcement services for the Tentacular Urutz Party, an underground psychedelic trance event held in Italy. This project showcased our custom-built horn-loaded sound system, specifically designed for electronic music events that demand exceptional low-frequency performance and crystal-clear highs."
        },
        {
          type: "heading",
          text: "The Sound System Setup"
        },
        {
          type: "paragraph",
          text: "For this event, we deployed our signature horn-loaded sound system featuring custom-designed speaker cabinets. The main stack included:"
        },
        {
          type: "list",
          text: "Main Stack Components:",
          items: [
            "4 x Horn-loaded mid-high cabinets with compression drivers",
            "2 x Horn-loaded low-mid cabinets",
            "4 x Folded horn subwoofers for extreme low-frequency response",
            "Professional-grade amplification with digital signal processing",
            "Complete DJ and live performer audio interface setup"
          ]
        },
        {
          type: "paragraph",
          text: "The horn-loaded design offers several advantages for psychedelic trance events, including greater efficiency, better directivity control, and reduced power requirements compared to conventional speaker designs. This results in cleaner sound at high volumes with minimal distortion."
        },
        {
          type: "heading",
          text: "Technical Challenges and Solutions"
        },
        {
          type: "paragraph",
          text: "The venue presented several acoustic challenges, including a relatively low ceiling height and parallel reflective surfaces. Our team addressed these issues by:"
        },
        {
          type: "list",
          text: "Solutions Implemented:",
          items: [
            "Carefully positioning the speakers to minimize unwanted reflections",
            "Implementing precise time alignment between all components",
            "Applying targeted equalization to compensate for room modes",
            "Using strategic acoustic treatment at critical reflection points"
          ]
        },
        {
          type: "paragraph",
          text: "The end result was a sound system that delivered exceptional clarity and impact, with the characteristic psychedelic trance sound that combines punchy, articulate bass with detailed highs that don't fatigue the ears even during long sessions."
        },
        {
          type: "heading",
          text: "Live Performance Support"
        },
        {
          type: "paragraph",
          text: "Beyond providing the sound system, our team also supported several live acts during the event. This included setting up monitoring solutions for performers, managing complex audio routing for hybrid DJ/live setups, and ensuring seamless transitions between acts."
        },
        {
          type: "paragraph",
          text: "The visual aesthetic of the sound system, featuring the distinctive artwork visible in the image, complemented the event's visual design and contributed to the immersive atmosphere that made the Tentacular Urutz Party a standout success."
        },
        {
          type: "heading",
          text: "Client Feedback"
        },
        {
          type: "quote",
          text: "The sound quality at our event exceeded our expectations. The system had incredible presence and depth while maintaining perfect clarity. Even at high volume levels, the sound remained comfortable and engaging. Many attendees commented specifically on the audio quality, which is rare and speaks to the exceptional work done by the technical team.",
          author: "Event Organizer, Tentacular Urutz"
        },
        {
          type: "paragraph",
          text: "We're proud to have contributed to the success of this event and look forward to supporting more underground electronic music events across Europe. If you're planning a similar event and require a sound system that goes beyond conventional rental options, contact us to discuss how we can help create an unforgettable sonic experience for your audience."
        }
      ],
      relatedPosts: ["2", "4", "6"]
    },
    "2": { 
      title: "Cloud-Lösungen für kleine Unternehmen",
      date: "22. Februar 2023",
      readTime: "7 Min. Lesezeit",
      author: "Cloud-Spezialist",
      category: "Cloud",
      imageSrc: "https://images.unsplash.com/photo-1544890225-2f3faec4cd60?auto=format&fit=crop&q=80",
      content: [
        {
          type: "paragraph",
          text: "Wie kleine Unternehmen Cloud-Technologie nutzen können, um Kosten zu senken, die Zusammenarbeit zu verbessern und den Betrieb effizient zu skalieren."
        }
      ],
      relatedPosts: []
    },
    "4": { 
      title: "Einrichtung eines sicheren Heimnetzwerks",
      date: "5. April 2023",
      readTime: "8 Min. Lesezeit",
      author: "Netzwerktechniker",
      category: "Netzwerk",
      imageSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80",
      content: [
        {
          type: "paragraph",
          text: "Wesentliche Schritte zur Erstellung einer sicheren und effizienten Heimnetzwerkeinrichtung, die die Geräte und Daten Ihrer Familie schützt."
        }
      ],
      relatedPosts: []
    },
    "6": { 
      title: "Der komplette Leitfaden für IT-Support für Remote-Teams",
      date: "30. Juni 2023",
      readTime: "9 Min. Lesezeit",
      author: "IT-Manager",
      category: "Support",
      imageSrc: "https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&q=80",
      content: [
        {
          type: "paragraph",
          text: "Wie Sie effektiven IT-Support für Remote-Mitarbeiter bereitstellen und die Produktivität in verteilten Arbeitsumgebungen aufrechterhalten können."
        }
      ],
      relatedPosts: []
    }
  };
  
  return blogPosts[id];
};
