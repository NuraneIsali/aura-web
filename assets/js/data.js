const products = [
   
  {
    id: 1,
    name: "Qızılı Damla Sırğa",
    category: "sirga",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80",
    description: "Zərif damla formalı qızılı sırğa."
  },
  {
    id: 2,
    name: "Mirvari Boyunbağı",
    category: "boyunbagi",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=800&q=80",
    description: "Klassik mirvari boyunbağı."
  },
  {
    id: 3,
    name: "Minimalist Üzük",
    category: "uzuk",
    price: 35.00,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    description: "Sadə və zərif qızılı üzük."
  },
  {
    id: 4,
    name: "Gümüşü Qolbaq",
    category: "qolbaq",
    price: 65.00,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    description: "Parlaq daşlarla bəzədilmiş qolbaq."
  },
  {
    id: 5,
    name: "Vintage Üzük",
    category: "uzuk",
    price: 85.00,
    image: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=800&q=80",
    description: "Vintage üslubunda daşlı üzük."
  },
  {
    id: 6,
    name: "Zərif Zəncir Boyunbağı",
    category: "boyunbagi",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1599459183200-59c7687f7f8f?auto=format&fit=crop&w=800&q=80",
    description: "İncə zəncirli boyunbağı."
  },
  {
    id: 7,
    name: "Həlqə Sırğa",
    category: "sirga",
    price: 30.00,
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80",
    description: "Klassik qızılı həlqə sırğa."
  },
  {
    id: 8,
    name: "Gül Formalı Qolbaq",
    category: "qolbaq",
    price: 75.00,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    description: "Gül motivli zərif qolbaq."
  },
  {
    id: 9,
    name: "Daşlı Sırğa",
    category: "sirga",
    price: 50.00,
    image: "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=800&q=80",
    description: "Parlaq daşlı sırğa modeli."
  },
  {
    id: 10,
    name: "İkili Üzük",
    category: "uzuk",
    price: 60.00,
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80",
    description: "Müasir dizaynlı ikili üzük."
  },
  {
    id: 11,
    name: "Qızılı Boyunbağı",
    category: "boyunbagi",
    price: 95.00,
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
    description: "Zərif qızılı boyunbağı."
  },
  {
    id: 12,
    name: "İnci Qolbaq",
    category: "qolbaq",
    price: 70.00,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80",
    description: "İncilərlə işlənmiş qolbaq."
  },
  {
    id: 13,
    name: "Qara Daşlı Üzük",
    category: "uzuk",
    price: 110.00,
    image: "https://images.unsplash.com/photo-1603974372039-adc49044b6bd?auto=format&fit=crop&w=800&q=80",
    description: "Qara daşlı premium üzük."
  },
  {
    id: 14,
    name: "Uzun Sırğa",
    category: "sirga",
    price: 40.00,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    description: "Uzun və parlaq sırğa modeli."
  },
  {
    id: 15,
    name: "Minimal Boyunbağı",
    category: "boyunbagi",
    price: 45.00,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Sadə minimalist boyunbağı."
  },
  {
    id: 16,
    name: "Parlaq Qolbaq",
    category: "qolbaq",
    price: 88.00,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    description: "Parlaq daşlı premium qolbaq."
  },
  {
    id: 17,
    name: "Klassik Üzük",
    category: "uzuk",
    price: 58.00,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    description: "Klassik dizaynlı qızılı üzük."
  },
  {
    id: 18,
    name: "Ağ Mirvari Sırğa",
    category: "sirga",
    price: 52.00,
    image: "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&w=800&q=80",
    description: "Ağ mirvarili zərif sırğa."
  },
  {
    id: 19,
    name: "Premium Boyunbağı",
    category: "boyunbagi",
    price: 140.00,
    image: "https://images.unsplash.com/photo-1601821765780-754fa98637c1?auto=format&fit=crop&w=800&q=80",
    description: "Premium keyfiyyətli boyunbağı."
  },
  {
    id: 20,
    name: "Zərif Qolbaq",
    category: "qolbaq",
    price: 62.00,
    image: "https://images.unsplash.com/photo-1573408301145-b98c4af06b8f?auto=format&fit=crop&w=800&q=80",
    description: "Sadə və zərif qolbaq modeli."
  }
];

