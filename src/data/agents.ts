export const agents = [
  { id: 1, slug: "anna-wisniewska", name: "Anna Wiśniewska", role: "Specjalistka ds. nieruchomości", specialties: ["Mieszkania", "Domy"], areas: ["Warszawa", "Gdańsk"], bio: "W scenariuszach demonstracyjnych Anna prowadzi przez wybór mieszkania i porównanie dostępnych układów. Zwraca uwagę na codzienne potrzeby, dojazdy i funkcjonalność przestrzeni." },
  { id: 2, slug: "michal-krawiec", name: "Michał Krawiec", role: "Doradca ds. nieruchomości", specialties: ["Domy", "Działki"], areas: ["Kraków", "Gorzów Wielkopolski"], bio: "Profil Michała prezentuje oferty z większym metrażem i tereny pod zabudowę. W demonstracji pomaga uporządkować pytania o ogród, otoczenie oraz dostęp do drogi." },
  { id: 3, slug: "zofia-mazur", name: "Zofia Mazur", role: "Specjalistka ds. wynajmu", specialties: ["Wynajem", "Mieszkania"], areas: ["Wrocław", "Kraków"], bio: "Oferty Zofii pokazują, jak ocenić mieszkanie pod kątem codziennego użytkowania. Jej profil pozwala przejrzeć przykładowe ogłoszenia i wypróbować formularz kontaktowy." },
  { id: 4, slug: "piotr-zielinski", name: "Piotr Zieliński", role: "Doradca ds. lokali użytkowych", specialties: ["Lokale", "Sprzedaż"], areas: ["Poznań", "Wrocław"], bio: "Piotr odpowiada w wersji demo za prezentację przestrzeni do pracy i lokali użytkowych. W jego ofertach można porównać metraż, układ i możliwości adaptacji." },
].map((agent) => ({
  ...agent,
  image: "/images/agents/agent-" + agent.id + ".webp",
  email: agent.slug.replace("-", ".") + "@estatiq.example",
  phone: "+48 000 000 00" + agent.id,
}));

export type Agent = (typeof agents)[number];
export const findAgent = (id: number) => agents.find((agent) => agent.id === id);
