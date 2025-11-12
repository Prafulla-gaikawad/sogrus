import { useState } from 'react';
import PageHero from '../PageHero';
import mandirImage from '../../images/mandir.jpg';
import historyImage from '../../images/history.jpg';
import aboutImage from '../../images/about.jpg';
import artImage from '../../images/art.jpg';
import environmentImage from '../../images/environment.jpg';
import famousPeopleImage from '../../images/famous people.jpg';
import gaavImage from '../../images/gaav.jpg';
import populationImage from '../../images/population.jpg';
import page0002 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0002.jpg';
import page0003 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0003.jpg';
import page0004 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0004.jpg';
import page0005 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0005.jpg';
import page0010 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0010.jpg';
import page0013 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0013.jpg';
import page0014 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0014.jpg';
import page0015 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0015.jpg';
import page0017 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0017.jpg';
import page0018 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0018.jpg';
import page0020 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0020.jpg';
import page0021 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0021.jpg';
import page0022 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0022.jpg';
import page0023 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0023.jpg';
import page0024 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0024.jpg';
import page0026 from '../../images/सोग्रस मेरा गाव मेरी धरोहर (3)_page-0026.jpg';
import img0026 from '../../images/IMG-20251112-WA0026.jpg';

const GalleryPage = () => {
  const [imageErrors, setImageErrors] = useState(new Set());

  const handleImageError = (imageId) => {
    setImageErrors(prev => new Set([...prev, imageId]));
  };

  // Safely create images array, filtering out any that failed to import
  const images = [
    { id: 1, src: gaavImage, alt: 'सोग्रस गाव' },
    { id: 2, src: aboutImage, alt: 'गावाबद्दल' },
    { id: 3, src: artImage, alt: 'कला आणि संस्कृती' },
    { id: 4, src: environmentImage, alt: 'पर्यावरण' },
    { id: 5, src: famousPeopleImage, alt: 'प्रसिद्ध व्यक्ती' },
    { id: 6, src: historyImage, alt: 'इतिहास' },
    { id: 7, src: populationImage, alt: 'लोकसंख्या' },
    { id: 8, src: mandirImage, alt: 'मंदिर' },
    { id: 9, src: img0026, alt: 'सोग्रस गाव' },
    { id: 10, src: page0002, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २' },
    { id: 11, src: page0003, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ ३' },
    { id: 12, src: page0004, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ ४' },
    { id: 13, src: page0005, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ ५' },
    { id: 14, src: page0010, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ १०' },
    { id: 15, src: page0013, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ १३' },
    { id: 16, src: page0014, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ १४' },
    { id: 17, src: page0015, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ १५' },
    { id: 18, src: page0017, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ १७' },
    { id: 19, src: page0018, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ १८' },
    { id: 20, src: page0020, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २०' },
    { id: 21, src: page0021, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २१' },
    { id: 22, src: page0022, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २२' },
    { id: 23, src: page0023, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २३' },
    { id: 24, src: page0024, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २४' },
    { id: 25, src: page0026, alt: 'सोग्रस मेरा गाव मेरी धरोहर - पृष्ठ २६' },
  ].filter(image => {
    // Filter out any images that are undefined, null, or failed to import
    if (!image || !image.src) {
      console.warn(`Image ${image?.id || 'unknown'} failed to load: ${image?.alt || 'unknown'}`);
      return false;
    }
    return true;
  });

  return (
    <div>
      <PageHero 
        title="फोटो गॅलरी" 
        subtitle="माहिती"
        image={gaavImage}
      />
      <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Dotted Line */}
          <div className="flex justify-center mb-4">
            <div className="w-32 border-t-2 border-dotted border-gray-400"></div>
          </div>

          {/* Sub-heading */}
          <p className="text-sm text-gray-500 text-center mb-2">माहिती</p>

          {/* Main Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-teal-800">
            फोटो गॅलरी
          </h2>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((image) => {
              if (imageErrors.has(image.id)) {
                return null; // Don't render broken images
              }
              return (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-[300px] object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={() => {
                      console.error(`Failed to load image: ${image.alt}`);
                      handleImageError(image.id);
                    }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default GalleryPage;

