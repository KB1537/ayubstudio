import { useState } from "react";

const collectionItems = [
  {
    id: "peace-hoodie-white",
    name: "Signature Hoodie",
    price: "$160",
    detail: "Heavyweight cotton hoodie with a relaxed, premium street-luxury fit.",
    image:
      "/collection/peace-hoodie.png"
  },
  {
    id: "peace-hoodie-black",
    name: "Peace Hoodie",
    price: "$110",
    detail: "Heavyweight cotton hoodie with a relaxed, premium street-luxury fit.",
    image:
      "/collection/peace-hoodie-black.jpg"
  },
  {
    id: "coming-soon-black",
    name: "Coming Soon",
    price: "—",
    detail: "Limited release. Sign up for updates and early access.",
    image: "/collection/coming-soon-black.png"
  },
  {
    id: "coming-soon-white",
    name: "Coming Soon",
    price: "—",
    detail: "Limited release. Sign up for updates and early access.",
    image: "/collection/coming-soon-white.png"
  },

];

function CollectionPage() {
  const [selectedItem, setSelectedItem] = useState(collectionItems[0]);

  return (
    <section className="page-content page-enter">
      <p className="section-kicker">Current Selection</p>
      <h1>The AYUB studio Collection</h1>
      <p className="section-lead">
        Explore our signature hoodies and stay tuned for new releases coming soon.
        Click any product to view details and price.
      </p>

      <div className="product-grid">
        {collectionItems.map((item) => (
          <article
            key={item.id}
            className={`product-card product-card-clickable${
              selectedItem.id === item.id ? " product-card-active" : ""
            }`}
            onClick={() => setSelectedItem(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                setSelectedItem(item);
              }
            }}
          >
            <img src={item.image} alt={item.name} className="product-image" />
            <h3>{item.name}</h3>
            <span>{item.price}</span>
          </article>
        ))}
      </div>

      <article className="product-detail">
        <h3>{selectedItem.name}</h3>
        <p>{selectedItem.detail}</p>
        <span>{selectedItem.price}</span>
      </article>
    </section>
  );
}

export default CollectionPage;
