// import SectionTitle from '../components/SectionTitle'
// import TeaCard from '../components/TeaCard'
// import { menuData } from '../data/data'
// import './Menu.css'

// function MenuSection({ title, items }) {
//   return (
//     <section className="section">
//       <div className="container">
//         <SectionTitle title={title} />
//         <div className="grid grid-3">
//           {items.map((item) => (
//             <TeaCard key={item.id} item={item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

//   return (
//     <div className="page-wrapper">
//       <section className="page-banner">
//         <div className="container">
//           <h1>Our Menu</h1>
//           <p>Explore our tea varieties, snacks, and signature cafe favorites.</p>
//         </div>
//       </section>

//       <MenuSection title="Milk Tea" items={menuData.milkTea} />
//       <MenuSection title="Green Tea" items={menuData.greenTea} />
//       <MenuSection title="Special Tea" items={menuData.specialTea} />
//       <MenuSection title="Snacks" items={menuData.snacks} />
//     </div>
//   )
// }

// export default Menu

// function Menu() {
//   return (
//     <div className="menu-page">

//       <div className="menu-card">
//         <h1 className="menu-title">MENU</h1>

//         <div className="menu-grid">

//           <div>
//             <h3 className="menu-heading">Milk Tea</h3>
//             {menuData.milkTea.map(item => (
//               <div key={item.id} className="menu-item">
//                 <span>{item.name}</span>
//                 <span>{item.price}</span>
//               </div>
//             ))}
//           </div>

//           <div>
//             <h3 className="menu-heading">Green Tea</h3>
//             {menuData.greenTea.map(item => (
//               <div key={item.id} className="menu-item">
//                 <span>{item.name}</span>
//                 <span>{item.price}</span>
//               </div>
//             ))}
//           </div>

//           <div>
//             <h3 className="menu-heading">Special Tea</h3>
//             {menuData.specialTea.map(item => (
//               <div key={item.id} className="menu-item">
//                 <span>{item.name}</span>
//                 <span>{item.price}</span>
//               </div>
//             ))}
//           </div>

//           <div>
//             <h3 className="menu-heading">Snacks</h3>
//             {menuData.snacks.map(item => (
//               <div key={item.id} className="menu-item">
//                 <span>{item.name}</span>
//                 <span>{item.price}</span>
//               </div>
//             ))}
//           </div>

//         </div>
//       </div>

//       <div className="page-wrapper">
//       <section className="page-banner">
//         <div className="container">
//           <h1>Our Menu</h1>
//           <p>Explore our tea varieties, snacks, and signature cafe favorites.</p>
//         </div>
//       </section>

//       <MenuSection title="Milk Tea" items={menuData.milkTea} />
//       <MenuSection title="Green Tea" items={menuData.greenTea} />
//       <MenuSection title="Special Tea" items={menuData.specialTea} />
//       <MenuSection title="Snacks" items={menuData.snacks} />
//     </div>
//     </div>

//   )
// }

// export default Menu// function Menu() {

// new coded by me{after review check it 27..03.2026}
// import SectionTitle from "../components/SectionTitle";
// import TeaCard from "../components/TeaCard";
// import { menuData } from "../data/data";
// import "./Menu.css";

// function MenuSection({ title, items }) {
//   return (
//     <section className="section">
//       <div className="container">
//         <SectionTitle title={title} />
//         <div className="grid grid-3">
//           {items.map((item) => (
//             <TeaCard key={item.id} item={item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Menu() {
//   return (
//     <div>
//       {/* ✅ 1. PAGE BANNER FIRST */}
//       <div className="page-wrapper">
//         <section className="page-banner">
//           <div className="container">
//             <h1>Our Menu</h1>
//             <p>
//               Explore our tea varieties, snacks, and signature cafe favorites.
//             </p>
//           </div>
//         </section>
//       </div>

//       {/* ✅ 2. BLACK MENU CARD */}
//       {/* ✅ Menu Card Heading Section */}
//       <section className="menu-heading-section">
//         <h2>Our Menu Card</h2>
//         <p>Browse our full list of teas and snacks</p>
//       </section>
//       <div className="menu-page">
//         <div className="menu-card">
//           <h1 className="menu-title">MENU</h1>

//           <div className="menu-grid">
//             <div>
//               <h3 className="menu-heading">Milk Tea</h3>
//               {menuData.milkTea.map((item) => (
//                 <div key={item.id} className="menu-item">
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//             <div>
//               <h3 className="menu-heading">Green Tea</h3>
//               {menuData.greenTea.map((item) => (
//                 <div key={item.id} className="menu-item">
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//             <div>
//               <h3 className="menu-heading">Special Tea</h3>
//               {menuData.specialTea.map((item) => (
//                 <div key={item.id} className="menu-item">
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//             <div>
//               <h3 className="menu-heading">Snacks</h3>
//               {menuData.snacks.map((item) => (
//                 <div key={item.id} className="menu-item">
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ✅ 3. CARD SECTIONS BELOW */}
//       <MenuSection title="Milk Tea" items={menuData.milkTea} />
//       <MenuSection title="Green Tea" items={menuData.greenTea} />
//       <MenuSection title="Special Tea" items={menuData.specialTea} />
//       <MenuSection title="Snacks" items={menuData.snacks} />
//     </div>
//   );
// }

// export default Menu;

// new version view code
// import { useState } from "react";
// import SectionTitle from "../components/SectionTitle";
// import TeaCard from "../components/TeaCard";
// import { menuData } from "../data/data";
// import "./Menu.css";

// function MenuSection({ title, items }) {
//   return (
//     <section className="section">
//       <div className="container">
//         <SectionTitle title={title} />
//         <div className="grid grid-3">
//           {items.map((item) => (
//             <TeaCard key={item.id} item={item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Menu() {
//   // ✅ STATE ADD
//   const [selectedTea, setSelectedTea] = useState(null);

//   return (
//     <div>
//       {/* ✅ 1. PAGE BANNER */}
//       <div className="page-wrapper">
//         <section className="page-banner">
//           <div className="container">
//             <h1>Our Menu</h1>
//             <p>
//               Explore our tea varieties, snacks, and signature cafe favorites.
//             </p>
//           </div>
//         </section>
//       </div>

//       {/* ✅ 2. BLACK MENU CARD */}
//       <section className="menu-heading-section">
//         <h2>Our Menu Card</h2>
//         <p>Browse our full list of teas and snacks</p>
//       </section>

//       <div className="menu-page">
//         <div className="menu-card">
//           <h1 className="menu-title">MENU</h1>

//           <div className="menu-grid">

//             {/* Milk Tea */}
//             <div>
//               <h3 className="menu-heading">Milk Tea</h3>
//               {menuData.milkTea.map((item) => (
//                 <div
//                   key={item.id}
//                   className="menu-item"
//                   onClick={() => setSelectedTea(item)}   // 👈 CLICK
//                 >
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Green Tea */}
//             <div>
//               <h3 className="menu-heading">Green Tea</h3>
//               {menuData.greenTea.map((item) => (
//                 <div
//                   key={item.id}
//                   className="menu-item"
//                   onClick={() => setSelectedTea(item)}
//                 >
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Special Tea */}
//             <div>
//               <h3 className="menu-heading">Special Tea</h3>
//               {menuData.specialTea.map((item) => (
//                 <div
//                   key={item.id}
//                   className="menu-item"
//                   onClick={() => setSelectedTea(item)}
//                 >
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Snacks */}
//             <div>
//               <h3 className="menu-heading">Snacks</h3>
//               {menuData.snacks.map((item) => (
//                 <div
//                   key={item.id}
//                   className="menu-item"
//                   onClick={() => setSelectedTea(item)}
//                 >
//                   <span>{item.name}</span>
//                   <span>{item.price}</span>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* ✅ 3. CARD SECTIONS */}
//       <MenuSection title="Milk Tea" items={menuData.milkTea} />
//       <MenuSection title="Green Tea" items={menuData.greenTea} />
//       <MenuSection title="Special Tea" items={menuData.specialTea} />
//       <MenuSection title="Snacks" items={menuData.snacks} />

//       {/* ✅ 4. MODAL POPUP */}
//       {selectedTea && (
//         <div className="modal-overlay" onClick={() => setSelectedTea(null)}>
//           <div className="modal-box" onClick={(e) => e.stopPropagation()}>

//             <span
//               className="close-btn"
//               onClick={() => setSelectedTea(null)}
//             >
//               ✖
//             </span>

//             {/* IMAGE (agar data me hai) */}
//             {selectedTea.image && (
//               <img src={selectedTea.image} alt="" />
//             )}

//             <h2>{selectedTea.name}</h2>
//             <p>
//               {selectedTea.description || "Freshly prepared delicious tea ☕"}
//             </p>

//             <h3>₹{selectedTea.price}</h3>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Menu;

import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import TeaCard from "../components/TeaCard";
import { menuData } from "../data/data";
import "./Menu.css";
import { FaSearch } from "react-icons/fa";

/* SECTION COMPONENT */
function MenuSection({ title, items, onCardClick, id }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <SectionTitle title={title} />
        <div className="grid grid-3">
          {items.map((item) => (
            <TeaCard key={item.id} item={item} onClick={onCardClick} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [selectedTea, setSelectedTea] = useState(null);
  const [search, setSearch] = useState(""); // ✅ SEARCH STATE

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      {/* BANNER */}
      <section className="page-banner">
        <div className="container">
          <h1>Our Menu</h1>
          <p>Explore our tea varieties and snacks</p>
        </div>
      </section>

      {/* 🔍 SEARCH BAR */}
      <section className="search-section">
  <div className="container">
    <div className="search-box">
      
      {/* 🔍 ICON */}
      <span className="search-icon">🔍</span>

      {/* INPUT */}
      <input
        type="text"
        placeholder="Search tea or snacks..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  </div>
</section>

      {/* MENU TABS */}
      <section className="section">
        <div className="container">
          <SectionTitle title="Our Tea Menu" subtitle="Browse by category" />

          <div className="menu-tabs">
            <div className="menu-tab" onClick={() => scrollTo("menu-card")}>
              📋 <p>Menu</p>
            </div>

            <div className="menu-tab" onClick={() => scrollTo("milk-tea")}>
              🥛 <p>Milk Tea</p>
            </div>

            <div className="menu-tab" onClick={() => scrollTo("green-tea")}>
              🍃 <p>Green Tea</p>
            </div>

            <div className="menu-tab" onClick={() => scrollTo("special-tea")}>
              ⭐ <p>Special Tea</p>
            </div>

            <div className="menu-tab" onClick={() => scrollTo("snacks")}>
              🍔 <p>Snacks</p>
            </div>
          </div>
        </div>
      </section>

      {/* MENU CARD */}
      <section id="menu-card" className="menu-page scroll-fix">
        <div className="menu-card">
          <h1 className="menu-title">MENU</h1>

          <div className="menu-grid">
            {Object.entries(menuData).map(([category, items]) => {
              // ✅ FILTER LOGIC
              const filteredItems = items.filter((item) =>
                item.name.toLowerCase().includes(search.toLowerCase()),
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={category}>
                  <h3 className="menu-heading">
                    {category.replace(/([A-Z])/g, " $1")}
                  </h3>

                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="menu-item"
                      onClick={() => setSelectedTea(item)}
                    >
                      <span>{item.name}</span>
                      <span>₹{item.price}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTIONS (unchanged) */}
      <MenuSection
        id="milk-tea"
        title="Milk Tea"
        items={menuData.milkTea}
        onCardClick={setSelectedTea}
      />

      <MenuSection
        id="green-tea"
        title="Green Tea"
        items={menuData.greenTea}
        onCardClick={setSelectedTea}
      />

      <MenuSection
        id="special-tea"
        title="Special Tea"
        items={menuData.specialTea}
        onCardClick={setSelectedTea}
      />

      <MenuSection
        id="snacks"
        title="Snacks"
        items={menuData.snacks}
        onCardClick={setSelectedTea}
      />

      {/* MODAL */}
      {selectedTea && (
        <div className="modal-overlay" onClick={() => setSelectedTea(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            {/* CLOSE BUTTON */}
            <span className="close-btn" onClick={() => setSelectedTea(null)}>
              ✖
            </span>

            {/* ✅ IMAGE FIX */}
            <img
              src={selectedTea.image}
              alt={selectedTea.name}
              className="modal-img"
            />

            <h2>{selectedTea.name}</h2>

            <p>
              {selectedTea.description || "Freshly prepared delicious tea ☕"}
            </p>

            <h3 className="price">{selectedTea.price}</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;
