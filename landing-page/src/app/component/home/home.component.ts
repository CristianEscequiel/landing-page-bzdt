import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  contactForm: FormGroup;
  isDarkMode: boolean = false;

  coreValues = [
    {
      icon: "fas fa-rocket",
      title: "Innovación",

      description: "Impulsamos emprendimientos, pequeños negocios y pymes con tecnología moderna y soluciones ágiles."
    },
    {
      icon: "fas fa-shield-alt",
      title: "Disponibilidad",
      description: "Accede y gestiona tu negocio desde cualquier computadora, estes donde estes."
    },
    {
      icon: "fas fa-hands-helping",
      title: "Soporte",
      description: "Acompañamiento humano y técnico, disponible cuando lo necesites."
    }
  ];


  pricingPlans = [
    {
      name: "Basic",
      price: 29,
      features: ["5 Users", "Basic Features", "Email Support", "2GB Storage"]
    },
    {
      name: "Pro",
      price: 79,
      features: ["15 Users", "Advanced Features", "Priority Support", "10GB Storage"]
    },
    {
      name: "Enterprise",
      price: 199,
      features: ["Unlimited Users", "Custom Features", "24/7 Support", "Unlimited Storage"]
    }
  ];

  keyFeatures = [
    {
      icon: "fas fa-briefcase",
      title: "Gestión Integral",
      description: "Administrá ventas, stock, clientes e ingresos desde una sola plataforma.",
      stat: "Todo en Uno"
    },
    {
      icon: "fas fa-boxes",
      title: "Control de Stock",
      description: "Gestión en tiempo real del inventario de tu empresa.",
      stat: "100% Visibilidad"
    },
    {
      icon: "fas fa-calendar-check",
      title: "Agenda de Citas",
      description: "Agenda y recordá reuniones o turnos (si brindas servicios).",
      stat: "150+ Citas Mensuales"
    },
    {
      icon: "fas fa-chart-pie",
      title: "Dashboard de Gestión",
      description: "Resumen de ingresos, egresos,ventas mensuales en un solo lugar.",
      stat: "1 Vista Unificada"
    },
    {
      icon: "fas fa-file-invoice",
      title: "Presupuestos y Facturación",
      description: "Generá y enviá presupuestos y facturas fácilmente.",
      stat: "1K+ Documentos Emitidos"
    },
    {
      icon: "fas fa-user-plus",
      title: "Egresos y pagos",
      description: "Registra tus pagos a proveedores y lleva al dia tus egresos.",
      stat: "500+ Ordenes de pagos"
    }
  ];
  showSuccessMessage: boolean = false;



  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      Asunto: ["", [Validators.required]],
      Nombre: ["", [Validators.required]],
      Mail: ["", [Validators.required, Validators.email]],
      Mensaje: ["", [Validators.required]]
    });
  }

  ngOnInit() {
    // this.checkTheme();
  }
  startFree() {
    const el = document.getElementById('contact');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
    this.contactForm.setValue({
      Asunto: "Quiero obtener el servicio BizData",
      Nombre: "",
      Mail: "",
      Mensaje: `Hola equipo de BizData,

Estoy interesado/a en contratar el servicio de BizData y me gustaría recibir más información sobre los planes, características y condiciones del servicio.

Desde ya, muchas gracias.
Quedo atento/a a su respuesta.

Saludos cordiales,
`

    })
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.http.post('https://api.bizdata.com.ar/contact', this.contactForm.value, {
        headers: { 'Content-Type': 'application/json' }
      }).subscribe({
        next: res => {
          this.contactForm.reset() ,
          this.showSuccessMessage = true;
          alert('Mensaje enviado!')},
        error: err => console.error('Error al enviar:', err)
      });
    }
  }

  closeModal() {
    this.showSuccessMessage = false;
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", this.isDarkMode ? "dark" : "light");
  }
  sendMsg(contact: FormGroup) {
    console.log('contact:', contact)
  }



  // private checkTheme() {
  //   const theme = localStorage.getItem("theme");
  //   this.isDarkMode = theme === "dark";
  //   if (this.isDarkMode) {
  //     document.documentElement.classList.add("dark");
  //   }
  // }
}
