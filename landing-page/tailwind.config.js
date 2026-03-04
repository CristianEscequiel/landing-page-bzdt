/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        // 🌞 Modo CLARO (nuevo)
        primary: {
          DEFAULT: "#0077B6", // Azul medio elegante
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#E8F6F9", // Celeste claro y cálido
          foreground: "#0F172A",
        },
        accent: {
          DEFAULT: "#48CAE4", // Azul claro vivo
          foreground: "#023E8A",
        },
        background: "#F8FBFC", // Blanco azulado claro, base general
        foreground: "#1E293B", // Texto fuerte
        card: {
          DEFAULT: "#FFFFFF", // Tarjetas blancas limpias
          foreground: "#1E293B",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#1E293B",
        },
        muted: {
          DEFAULT: "#E2EDF2",
          foreground: "#0077B6",
        },
        destructive: {
          DEFAULT: "#EF4444",
          foreground: "#FFFFFF",
        },
        border: "#D4E1E8",
        input: "#E0F2F8",
        ring: "#00B4D8",

        // 🌙 Modo OSCURO (se mantiene intacto)
        dark: {
          primary: "#00B4D8", // acento brillante (botones, links)
          "primary-foreground": "#FFFFFF",
        
          secondary: "#1E293B", // fondo de secciones o navbar
          "secondary-foreground": "#E0F7FA",
        
          accent: "#0EA5E9", // azul claro vivo, complementario
          "accent-foreground": "#CAF0F8",
        
          background: "#0B0F19", // ✅ fondo base más suave que #03045E
          foreground: "#F1F5F9", // ✅ blanco suave que no cansa
        
          card: "#111827", // fondo para tarjetas, ligeramente más claro
          "card-foreground": "#F8FAFC",
        
          popover: "#1E293B",
          "popover-foreground": "#E0F7FA",
        
          muted: "#334155",
          "muted-foreground": "#00B4D8",
        
          destructive: "#EF4444",
          "destructive-foreground": "#FFFFFF",
        
          border: "#334155",
          input: "#1E293B",
          ring: "#00B4D8",
        } ,
        

        // Paleta para gráficos (opcional)
        chart: {
          1: "#00B4D8",
          2: "#0077B6",
          3: "#3B82F6",
          4: "#0EA5E9",
          5: "#F472B6",
        },
      },
    }
  },
  plugins: [],
  darkMode: "class", // sigue funcionando con <html class="dark">
}
