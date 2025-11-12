import PageHero from '../PageHero';
import PopulationStats from '../PopulationStats';
import Achievements from '../Achievements';
import gaavImage from '../../images/gaav.jpg';
import environmentImage from '../../images/environment.jpg';
import populationImage from '../../images/population.jpg';

const VillageInfoPage = () => {
  return (
    <div>
      <PageHero 
        title="गावाची माहिती" 
        subtitle="माहिती"
        image={gaavImage}
      />
      
      {/* Village Images Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="rounded-xl shadow-lg overflow-hidden">
                <img
                  src={environmentImage}
                  alt="गावाचे पर्यावरण"
                  className="w-full h-[400px] object-cover"
                />
                <div className="p-6 bg-gradient-to-br from-teal-50 to-blue-50">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">पर्यावरण</h3>
                  <p className="text-gray-700">
                    सोग्रस गाव निसर्गाच्या सान्निध्यात आहे. गावातील हरित क्षेत्र आणि स्वच्छ पर्यावरण गावाच्या सौंदर्यात भर घालते.
                  </p>
                </div>
              </div>
              <div className="rounded-xl shadow-lg overflow-hidden">
                <img
                  src={populationImage}
                  alt="लोकसंख्या"
                  className="w-full h-[400px] object-cover"
                />
                <div className="p-6 bg-gradient-to-br from-teal-50 to-blue-50">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">लोकसंख्या</h3>
                  <p className="text-gray-700">
                    गावातील लोकसंख्या १५४२ आहे. गावातील लोक एकत्रितपणे राहतात आणि सामाजिक एकता जपतात.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-teal-800">
              गावाची माहिती
            </h2>
            
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <div className="prose max-w-none">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">गाव परिचय</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  सोग्रस हे एक समृद्ध व शांत गाव आहे, जिथे शेती, परंपरा आणि एकतेला महत्त्व दिले जाते. 
                  गावात साक्षरतेचा दर उच्च आहे आणि शिक्षणाचा दर्जा चांगला आहे. 
                  स्वतःची ग्रामपंचायत असल्याने स्थानिक पातळीवर प्रशासनाची सुविधा उपलब्ध आहे.
                </p>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4">स्थान</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  ग्रामपंचायत कार्यालय सोग्रस, ता. चांदवड, जि. नाशिक
                </p>

                <h3 className="text-2xl font-bold text-gray-800 mb-4">ग्रामपंचायत माहिती</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-600 mb-1">ग्रामपंचायत स्थापना वर्ष</p>
                    <p className="text-xl font-bold text-teal-800">१९६२</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-600 mb-1">सदस्य संख्या</p>
                    <p className="text-xl font-bold text-teal-800">०९</p>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-4">मुख्य वैशिष्ट्ये</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                  <li>उच्च साक्षरता दर</li>
                  <li>शेती हा मुख्य व्यवसाय</li>
                  <li>सांस्कृतिक वारसा जपणारे गाव</li>
                  <li>राष्ट्रीय महामार्गाजवळ सोयीस्कर स्थान</li>
                  <li>आरोग्य आणि शिक्षण सुविधा उपलब्ध</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Achievements />
      <PopulationStats />
      
      {/* Member Information Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-teal-800">
              ग्रामपंचायत सदस्य माहिती
            </h2>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-teal-600 text-white">
                    <tr>
                      <th className="px-4 py-3 text-left">अ.क्र.</th>
                      <th className="px-4 py-3 text-left">सदस्य नाव</th>
                      <th className="px-4 py-3 text-left">हुद्दा</th>
                      <th className="px-4 py-3 text-left">मोबाईल नंबर</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०१</td>
                      <td className="px-4 py-3 font-medium">श्री. भास्करराव पुंडलिकराव गांगुर्डे</td>
                      <td className="px-4 py-3">सरपंच</td>
                      <td className="px-4 py-3">
                        <a href="tel:9764877329" className="text-teal-600 hover:text-teal-800">९७६४८७७३२९</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०२</td>
                      <td className="px-4 py-3 font-medium">श्री. प्रकाश चंद्रभान गांगुर्डे</td>
                      <td className="px-4 py-3">उपसरपंच</td>
                      <td className="px-4 py-3">
                        <a href="tel:9850446098" className="text-teal-600 hover:text-teal-800">९८५०४४६०९८</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०३</td>
                      <td className="px-4 py-3 font-medium">श्री. छबू चिंधू दमाळे</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9822156308" className="text-teal-600 hover:text-teal-800">९८२२१५६३०८</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०४</td>
                      <td className="px-4 py-3 font-medium">सौ. शिनाबाई आण्णा जाधव</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9860713857" className="text-teal-600 hover:text-teal-800">९८६०७१३८५७</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०५</td>
                      <td className="px-4 py-3 font-medium">सौ. बेबी सुभाष गांगुर्डे</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9322848641" className="text-teal-600 hover:text-teal-800">९३२२८४८६४१</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०६</td>
                      <td className="px-4 py-3 font-medium">सौ. इंदुबाई चंद्रभान गांगुर्डे</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9921045705" className="text-teal-600 hover:text-teal-800">९९२१०४५७०५</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०७</td>
                      <td className="px-4 py-3 font-medium">सौ. मीरा समाधान शिंदे</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9850821441" className="text-teal-600 hover:text-teal-800">९८५०८२१४४१</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०८</td>
                      <td className="px-4 py-3 font-medium">श्री. परशराम दौलत गांगुर्डे</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9881183721" className="text-teal-600 hover:text-teal-800">९८८११८३७२१</a>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3">०९</td>
                      <td className="px-4 py-3 font-medium">सौ. चंद्रकला हिरामण गांगुर्डे</td>
                      <td className="px-4 py-3">सदस्य</td>
                      <td className="px-4 py-3">
                        <a href="tel:9850867504" className="text-teal-600 hover:text-teal-800">९८५०८६७५०४</a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Village Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {/* Family Information */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                कुटुंबांबाबत माहिती (निर्मल भारत अभियान नुसार)
              </h3>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-teal-600 text-white">
                      <tr>
                        <th className="px-4 py-3 text-left">वर्ग</th>
                        <th className="px-4 py-3 text-left">अ.जा (SC)</th>
                        <th className="px-4 py-3 text-left">अ.ज (ST)</th>
                        <th className="px-4 py-3 text-left">इतर</th>
                        <th className="px-4 py-3 text-left">एकूण</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">दा.रे.खालील (BPL)</td>
                        <td className="px-4 py-3">३४</td>
                        <td className="px-4 py-3">४३</td>
                        <td className="px-4 py-3">२१५</td>
                        <td className="px-4 py-3 font-semibold">२९२</td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">दा.रे.वरील (APL)</td>
                        <td className="px-4 py-3">३०</td>
                        <td className="px-4 py-3">२४</td>
                        <td className="px-4 py-3">२०४</td>
                        <td className="px-4 py-3 font-semibold">२५८</td>
                      </tr>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">इंदिरा आवासाचे (२००२/०७) नुसार लाभार्थी</td>
                        <td className="px-4 py-3">०२</td>
                        <td className="px-4 py-3">०३</td>
                        <td className="px-4 py-3">०८</td>
                        <td className="px-4 py-3 font-semibold">१३</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Houses Information */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                एकूण घरे (गावात व मळ्यात)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-6 text-center shadow-md">
                  <p className="text-gray-600 mb-2">कच्ची घरे</p>
                  <p className="text-3xl font-bold text-teal-800">१४०</p>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-6 text-center shadow-md">
                  <p className="text-gray-600 mb-2">अर्धे पक्के</p>
                  <p className="text-3xl font-bold text-teal-800">९२</p>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-6 text-center shadow-md">
                  <p className="text-gray-600 mb-2">पक्के</p>
                  <p className="text-3xl font-bold text-teal-800">१५</p>
                </div>
                <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-lg p-6 text-center shadow-md text-white">
                  <p className="mb-2">एकूण</p>
                  <p className="text-3xl font-bold">२४७</p>
                </div>
              </div>
            </div>

            {/* Voters Information */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                एकूण मतदार
              </h3>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <p className="text-gray-600 mb-2">एकूण मतदार</p>
                    <p className="text-3xl font-bold text-teal-800">११३६</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <p className="text-gray-600 mb-2">स्त्री</p>
                    <p className="text-3xl font-bold text-teal-800">५८८</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 text-center">
                    <p className="text-gray-600 mb-2">पुरुष</p>
                    <p className="text-3xl font-bold text-teal-800">५४८</p>
                  </div>
                  <div className="bg-teal-100 rounded-lg p-6 text-center">
                    <p className="text-gray-700 mb-2 font-semibold">एकूण</p>
                    <p className="text-3xl font-bold text-teal-800">११३६</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Geographical Area */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                भौगोलिक क्षेत्राविषयी
              </h3>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">एकूण भौगोलिक क्षेत्र</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700">एकूण क्षेत्र</span>
                        <span className="font-bold text-teal-800">३०५.८९ हेक्टर</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700">कृषी क्षेत्र</span>
                        <span className="font-bold text-teal-800">२६५.७४ हेक्टर</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700">बागायत क्षेत्र</span>
                        <span className="font-bold text-teal-800">९०.०४ हेक्टर</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700">जिरायत क्षेत्र</span>
                        <span className="font-bold text-teal-800">१७५.७० हेक्टर</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">गावठाण</span>
                        <span className="font-bold text-teal-800">४०.१५ हेक्टर</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">ग्रा.पं. मालकीचे एकूण क्षेत्र</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700">गट नं. ४०८</span>
                        <span className="font-bold text-teal-800">०.५२ हेक्टर</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700">गट नं. १५६/३</span>
                        <span className="font-bold text-teal-800">१.४२ हेक्टर</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="text-gray-700 font-semibold">एकूण</span>
                        <span className="font-bold text-teal-800">१.९४ हेक्टर</span>
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">एकूण शेततळे</span>
                          <span className="font-bold text-teal-800">०८</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">विहिरी</span>
                          <span className="font-bold text-teal-800">१५९</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-700">बोअर वेल</span>
                          <span className="font-bold text-teal-800">९५</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Basic Facilities */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                पायाभूत सुविधा
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                  <p className="text-gray-700 mb-2">ग्रामपंचायत कार्यालय</p>
                  <p className="text-2xl font-bold text-teal-800">०१</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                  <p className="text-gray-700 mb-2">तलाठी कार्यालय</p>
                  <p className="text-2xl font-bold text-teal-800">०१</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                  <p className="text-gray-700 mb-2">आरोग्य उपकेंद्र</p>
                  <p className="text-2xl font-bold text-teal-800">०१</p>
                </div>
                <div className="bg-white rounded-lg shadow-md p-6 text-center border border-gray-100">
                  <p className="text-gray-700 mb-2">स्वस्त धान्य दुकान</p>
                  <p className="text-2xl font-bold text-teal-800">०१</p>
                </div>
              </div>
            </div>

            {/* Main Village Matters */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                गावातील मुख्य बाबी
              </h3>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">स्मशानभूमी</p>
                    <p className="text-2xl font-bold text-teal-800">१</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">समाजमंदिर</p>
                    <p className="text-2xl font-bold text-teal-800">१</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">सार्वजनिक सभागृह</p>
                    <p className="text-2xl font-bold text-teal-800">२</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">वि.वि. सोसायटी</p>
                    <p className="text-2xl font-bold text-teal-800">१</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">बँक</p>
                    <p className="text-2xl font-bold text-teal-800">१</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">दवाखाने</p>
                    <p className="text-2xl font-bold text-teal-800">२</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">पिठाची गिरणी</p>
                    <p className="text-2xl font-bold text-teal-800">३</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-1">दुध डेअरी</p>
                    <p className="text-2xl font-bold text-teal-800">१</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VillageInfoPage;

