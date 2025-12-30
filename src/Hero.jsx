import heroImg from './assets/hero.svg';

const Hero = () => {
    return (
        <section className='hero'>
            <div className='hero center'>
                <div className='hero-title'>
                    <h1>Contentful CMS</h1>
                    <p>
                        Waistcoat chicharrones la croix, 90's squid williamsburg offal viral flannel jean shorts meggings swag subway tile.
                        Franzen ugh blog photo booth cronut, semiotics man bun before they sold out schlitz sartorial art party
                        single-origin coffee bicycle rights direct trade. YOLO tbh letterpress gastropub DSA occupy. Typewriter you probably
                        haven't heard of them disrupt blue bottle, green juice authentic tumeric messenger bag pok pok jianbing meditation.
                    </p>
                </div>

                <div className='img-container'>
                    <img
                        src={heroImg}
                        alt='woman and the browser'
                        className='img'
                    />
                </div>
            </div>
        </section>
    );
};
export default Hero;
