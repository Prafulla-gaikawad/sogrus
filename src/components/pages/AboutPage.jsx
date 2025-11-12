import PageHero from '../PageHero';
import About from '../About';
import Leadership from '../Leadership';
import gaavImage from '../../images/gaav.jpg';
import aboutImage from '../../images/about.jpg';
import historyImage from '../../images/history.jpg';
import famousPeopleImage from '../../images/famous people.jpg';

const AboutPage = () => {
  return (
    <div>
      <PageHero 
        title="आमच्याबद्दल" 
        subtitle="माहिती"
        image={gaavImage}
      />
      <About />
      
      {/* Additional About Sections with Images */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {/* History Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 flex items-center">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">गावाचा इतिहास</h3>
                    <p className="text-gray-700 leading-relaxed">
                      सोग्रस गावाचा समृद्ध इतिहास आहे. गावाच्या स्थापनेपासून ते आजपर्यंतच्या विकासाच्या प्रवासात अनेक महत्त्वाच्या घटना घडल्या आहेत. गावातील लोकांनी आपल्या परंपरा आणि संस्कृती जपली आहे आणि ती पुढील पिढ्यांपर्यंत पोहोचवली आहे.
                    </p>
                  </div>
                </div>
                <div className="relative h-[400px] md:h-auto">
                  <img
                    src={historyImage}
                    alt="गावाचा इतिहास"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Famous People Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-[400px] md:h-auto order-2 md:order-1">
                  <img
                    src={famousPeopleImage}
                    alt="प्रसिद्ध व्यक्ती"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-12 flex items-center order-1 md:order-2">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-4">गावातील प्रसिद्ध व्यक्ती</h3>
                    <p className="text-gray-700 leading-relaxed">
                      सोग्रस गावात अनेक प्रसिद्ध व्यक्ती जन्माला आल्या आहेत ज्यांनी विविध क्षेत्रांमध्ये योगदान दिले आहे. या व्यक्तींनी गावाच्या विकासात महत्त्वाची भूमिका बजावली आहे आणि गावाच्या गौरवासाठी काम केले आहे.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Village Image Section */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-[500px]">
                <img
                  src={aboutImage}
                  alt="सोग्रस गावाबद्दल"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <div className="p-8 text-white">
                    <h3 className="text-3xl font-bold mb-4">सोग्रस - मेरा गाव मेरी धरोहर</h3>
                    <p className="text-lg leading-relaxed">
                      सोग्रस हे एक अभिमानास्पद गाव आहे जिथे परंपरा, संस्कृती आणि आधुनिकता एकत्र येतात. गावातील लोक एकत्रितपणे राहतात आणि गावाच्या विकासासाठी काम करतात.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Leadership />
    </div>
  );
};

export default AboutPage;

