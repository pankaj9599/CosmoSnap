import Similarimagecard from "../Components/Similarimagecard";
function Similar({
  words,
  onWordClick,
}: {
  words: any[];
  onWordClick: (name: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="text-2xl mt-0 font-semibold text-mineShaft-500 mb-2">
        Related Words
      </div>
      {words.map((w, idx) => (
        <div key={idx}>
          <Similarimagecard word={w.word} onWordClick={onWordClick} />
        </div>
      ))}
    </div>
  );
}

export default Similar;
