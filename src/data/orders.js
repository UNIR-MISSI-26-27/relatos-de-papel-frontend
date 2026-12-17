const sampleDelivery = {
  name: "Destinatario de prueba",
  address: "Calle de Ejemplo, 12",
  postalCode: "28001",
  city: "Madrid",
};

export const orders = [
  {
    id: "order-001",
    userId: "user-001",
    delivery: sampleDelivery,
    date: "2026-12-01",
    items: [
      {
        bookId: 8,
        title: "Nadie recuerda a Valeria",
        price: 16.69,
        quantity: 1,
        format: "physical",
      },
    ],
    total: 16.69,
    status: "completed",
  },
  {
    id: "order-002",
    userId: "user-001",
    delivery: sampleDelivery,
    date: "2026-12-03",
    items: [
      {
        bookId: 1,
        title: "La cartógrafa del olvido",
        price: 10.57,
        quantity: 1,
      },
    ],
    total: 10.57,
    status: "cancelled",
  },
  {
    id: "order-003",
    userId: "user-001",
    delivery: sampleDelivery,
    date: "2026-12-06",
    items: [
      {
        bookId: 2,
        title: "Donde duermen los faros",
        price: 26.87,
        quantity: 1,
      },
      {
        bookId: 3,
        title: "El coleccionista de tormentas",
        price: 21.62,
        quantity: 1,
      },
    ],
    total: 48.49,
    status: "completed",
  },
  {
    id: "order-004",
    userId: "user-001",
    delivery: sampleDelivery,
    date: "2026-12-10",
    items: [
      {
        bookId: 4,
        title: "Ceniza en los bolsillos",
        price: 20,
        quantity: 2,
      },
    ],
    total: 40,
    status: "completed",
  },
  {
    id: "order-005",
    userId: "user-001",
    delivery: sampleDelivery,
    date: "2026-12-14",
    items: [
      {
        bookId: 5,
        title: "Los martes de la señora Abril",
        price: 17.65,
        quantity: 1,
      },
      {
        bookId: 7,
        title: "El idioma de las luciérnagas",
        price: 25.87,
        quantity: 1,
      },
    ],
    total: 43.52,
    status: "out-for-delivery",
  },
];
