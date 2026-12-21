const TeamCard = ({ photo, name, role }) => {
  return (
    <figure className="group relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0D1018]">
      <img
        src={photo}
        alt={`Foto ${name}`}
        width={480}
        height={600}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#04050A] via-[#04050A]/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/0 to-cyan-400/0 mix-blend-overlay transition-colors duration-700 group-hover:from-blue-500/25 group-hover:to-violet-400/20" />

      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
        <p className="font-display text-base font-semibold leading-tight sm:text-lg">{name}</p>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-cyan-300/80">{role}</p>
      </figcaption>
    </figure>
  );
};

export default TeamCard;
