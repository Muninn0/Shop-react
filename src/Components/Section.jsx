const Section = ({ titre, children }) => {
  return (
    <section className="section">
      <h2 className="section__title">{titre}</h2>
      {children}
    </section>
  );
};

export default Section;