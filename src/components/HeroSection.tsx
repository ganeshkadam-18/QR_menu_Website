const HeroSection = () => {
  return (
    <header className="relative h-56 md:h-64 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop')`,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
      
      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold tracking-wide">
          <span className="text-foreground">GRAND DELIGHT </span>
          <span className="text-primary">RESTAURANT</span>
        </h1>
        
        {/* Orange underline */}
        <div className="w-24 h-1 bg-primary mt-4 rounded-full" />
        
        <p className="mt-4 text-muted-foreground italic text-sm md:text-base">
          Serving Excellence Since 1995
        </p>
      </div>
    </header>
  );
};

export default HeroSection;
