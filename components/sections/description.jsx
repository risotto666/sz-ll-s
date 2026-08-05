export default function Description() {
  return (
    <section
      id="description"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20 section-slant section-slant-next"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-balance">A lakásról</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Üdvözöllek ebben a csodálatos apartmanban, amely a modern kényelem
              és a tradicionális magyar vendégszeretet tökéletes kombinációja. A
              lakás Salgótarján szívében található, és tökéletes választás azok
              számára, akik szeretnék felfedezni a város szépségeit.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Az apartman teljesen felújított, modern bútorozottal és korszerű
              készülékekkel ellátott. A 50 négyzetméteres alapterület ideális
              egy vagy két személy számára, akik értékelik a kényelmet és a
              praktikusságot.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Az otthon hangulatos nappali szobával, két kényelmes hálószobával,
              teljes felszereltségű konyhával és modern fürdőszobával
              rendelkezik. Az erkélyről gyönyörű város kilátás nyílik.
            </p>
          </div>
          <div className="bg-accent/10 rounded-xl p-8 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Helyszín</h3>
              <p className="text-muted-foreground">
                Salgótarján, Magyarország - Ideális város a turizmushoz és a
                pihenéshez
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Típus</h3>
              <p className="text-muted-foreground">Modern apartman</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Alapterület</h3>
              <p className="text-muted-foreground">50 m²</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Befogadóképesség</h3>
              <p className="text-muted-foreground">2 főig</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Ár</h3>
              <p className="text-2xl font-bold text-accent">8000 Ft/éjszaka</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
