import PageHero from '../PageHero';
import mandirImage from '../../images/mandir.jpg';
import gaavImage from '../../images/gaav.jpg';
import artImage from '../../images/art.jpg';
import environmentImage from '../../images/environment.jpg';
import historyImage from '../../images/history.jpg';

const TourismPage = () => {
  const touristPlaces = [
    {
      id: 1,
      image: gaavImage,
      title: 'सोग्रस गाव',
      description: 'सोग्रस हे एक सुंदर आणि शांत गाव आहे जिथे आपण निसर्गाचा आनंद घेऊ शकता आणि गावाच्या संस्कृतीचा अनुभव घेऊ शकता. गावातील हरित क्षेत्र आणि स्वच्छ वातावरण पर्यटकांसाठी आकर्षक आहे.',
      location: 'सोग्रस'
    },
    {
      id: 2,
      image: artImage,
      title: 'कला आणि संस्कृती',
      description: 'गावातील समृद्ध कला आणि संस्कृती पर्यटकांसाठी एक अनोखा अनुभव आहे. येथे आपण गावाच्या परंपरागत कला, नृत्य, संगीत आणि इतर सांस्कृतिक कार्यक्रम पाहू शकता.',
      location: 'सोग्रस'
    },
    {
      id: 3,
      image: environmentImage,
      title: 'निसर्ग आणि पर्यावरण',
      description: 'निसर्गाच्या सान्निध्यात असलेले हे स्थळ पर्यटकांसाठी आकर्षक आहे. येथे आपण शांतता, सौंदर्य आणि निसर्गाचा अनुभव घेऊ शकता. गावातील हरित क्षेत्र आणि स्वच्छ हवा आरोग्यासाठी फायदेशीर आहे.',
      location: 'सोग्रस'
    },
    {
      id: 4,
      image: mandirImage,
      title: 'धार्मिक स्थळे',
      description: 'गावात अनेक प्राचीन आणि पवित्र मंदिरे आहेत जिथे भक्तांची श्रद्धा आणि भक्ती दिसून येते. या मंदिरांमध्ये खंडेराव मंदिर, मारुती मंदिर, महादेव मंदिर इत्यादी समाविष्ट आहेत.',
      location: 'सोग्रस'
    },
    {
      id: 5,
      image: historyImage,
      title: 'ऐतिहासिक स्थळे',
      description: 'गावात अनेक ऐतिहासिक महत्त्वाची स्थळे आहेत जी गावाच्या समृद्ध इतिहासाची साक्ष देतात. येथे आपण गावाच्या विकासाच्या प्रवासाचा अनुभव घेऊ शकता.',
      location: 'सोग्रस'
    }
  ];

  return (
    <div>
      <PageHero 
        title="पर्यटन स्थळ" 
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
            पर्यटन स्थळ
          </h2>

          {/* Tourist Places Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {touristPlaces.map((place) => (
              <div
                key={place.id}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={place.image}
                    alt={place.title}
                    className="w-full h-[250px] object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-teal-800 mb-3">
                    {place.title}
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {place.description}
                  </p>
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span>{place.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};

export default TourismPage;

