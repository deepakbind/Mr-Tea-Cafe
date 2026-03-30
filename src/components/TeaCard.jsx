// function TeaCard({ item }) {
//   return (
//     <div className="card tea-card">
//       {item.image && <img src={item.image} alt={item.name} className="card-image" />}
//       <div className="card-body">
//         <div className="card-top">
//           <h3>{item.name}</h3>
//           <span>{item.price}</span>
//         </div>
//         {item.description && <p>{item.description}</p>}
//       </div>
//     </div>
//   )
// }

// export default TeaCard

// latest version code
import "./TeaCard.css";

function TeaCard({ item, onClick }) {
  return (
    <div className="card tea-card">
      
      <div className="image-box">
        <img src={item.image} alt={item.name} className="card-image" />

        {/* ✅ FIX: button पर onClick */}
        <button
          className="view-btn"
          onClick={(e) => {
            e.stopPropagation(); // 🔥 important (card click avoid)
            onClick(item);
          }}
        >
          View
        </button>
      </div>

      {/* ✅ OPTIONAL: card click भी रखना है तो */}
      <div
        className="card-body"
        onClick={() => onClick(item)}
      >
        <div className="card-top">
          <h3>{item.name}</h3>
          <span>₹{item.price}</span>
        </div>

        {item.description && <p>{item.description}</p>}
      </div>

    </div>
  );
}

export default TeaCard;
