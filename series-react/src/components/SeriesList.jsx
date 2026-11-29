import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series }) {
  return (
    <section className="series-list">
      {series.map(s => (
        <SeriesCard
          key={s.id}
          title={s.title}
          genre={s.genre}
          startYear={s.startYear}
          creator={s.creator.name}
          ended={s.ended}
          nextYear={s.nextSeason?.year}
          seasons={s.seasons}
        />
      ))}
    </section>
  );
}

export default SeriesList;