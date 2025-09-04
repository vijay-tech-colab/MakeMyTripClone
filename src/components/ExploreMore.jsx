
import where2Go from '../assets/images/ic_home_tertiary_where2go.png';
import insurence from '../assets/images/ic_home_tertiary_insurance.png';
import giftCards from '../assets/images/ic_home_tertiary_giftcards.png';
import mice from '../assets/images/ic_home_tertiary_mice.png';
import flight from '../assets/images/ic_home_tertiary_intlflight.png'
const items = [
  {
    title: "Where2Go",
    image: where2Go,
    desc: null,
  },
  {
    title: "Insurance",
    image: insurence,
    desc: "For International Trips",
  },
  {
    title: "Explore International Flights",
    image: flight,
    desc: "Cheapest Flights to Paris, Bali, Tokyo & more",
  },
  {
    title: "MICE",
    image: mice,
    desc: "Offsites, Events & Meetings",
  },
  {
    title: "Gift Cards",
    image: giftCards,
    desc: null,
  },
];


export default  function ExploreMore () {
  return (
    <div className="flex items-center justify-between bg-white p-2 rounded-4xl shadow divide-x divide-gray-200 absolute -top-6 left-[50%] translate-x-[-50%] w-[70%]">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-2 px-3 cursor-pointer hover:opacity-80 transition"
        >
          {/* Image */}
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              className="h-6 w-6 object-contain"
            />
          )}

          {/* Text */}
          <div className="flex flex-col">
            <span className="text-xs font-medium">{item.title}</span>
            {item.desc && (
              <span className="text-[10px] text-gray-500">{item.desc}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
