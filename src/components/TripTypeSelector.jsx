const TripTypeSelector = () => (
  <div className="flex flex-wrap gap-4 py-2 mt-5">
    {["One Way", "Round Trip", "Multi City"].map((type, i) => (
      <label
        key={i}
        className="flex items-center gap-2 cursor-pointer px-3 py-2 rounded-md hover:border-blue-500 transition-colors
                   text-sm sm:text-base"
      >
        <input
          type="radio"
          name="tripType"
          defaultChecked={i === 0}
          className="accent-blue-600 w-4 h-4 sm:w-5 sm:h-5"
        />
        {type}
      </label>
    ))}
  </div>
);

export default TripTypeSelector;
