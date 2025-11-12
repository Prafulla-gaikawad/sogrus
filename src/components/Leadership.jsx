import { useHomeData } from '../hooks/useHomeData';
import dummyImage from '../images/dummy.jpg';
import sarpanchSogrusImage from '../images/sarpanchsogrus.jpg';
import sadasyaImage from '../images/sadasya.jpg';
import sadasya1Image from '../images/sadasya1.jpg';
import sadasya2Image from '../images/sadasya2.jpg';
import sadasya3Image from '../images/sadasya3.jpg';
import sadasya4Image from '../images/sadasya4.jpg';
import sadasya5Image from '../images/sadasya5.jpg';
import sadasya6Image from '../images/sadasya6.jpg';

const Leadership = () => {
  const { data, loading } = useHomeData();
  const language = 'mr'; // Default to Marathi

  // Fallback images for team members
  const sadasyaImages = [
    sadasyaImage,
    sadasya1Image,
    sadasya2Image,
    sadasya3Image,
    sadasya4Image,
    sadasya5Image,
    sadasya6Image,
  ];

  // Helper to get full image URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return dummyImage;
    if (imageUrl.startsWith('http')) return imageUrl;
    
    // API returns URLs like "/api/images/..." 
    // VITE_API_BASE_URL is "http://localhost:5000/api"
    // So we need to remove /api from base URL if URL already starts with /api
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    if (imageUrl.startsWith('/api')) {
      // Remove /api from base URL to avoid double /api
      const baseWithoutApi = baseUrl.replace(/\/api$/, '');
      return `${baseWithoutApi}${imageUrl}`;
    }
    return `${baseUrl}${imageUrl}`;
  };

  // Helper to get Sarpanch image with fallback
  const getSarpanchImage = (imageUrl) => {
    if (imageUrl) return getImageUrl(imageUrl);
    return sarpanchSogrusImage; // Use sarpanchsogrus.jpg as fallback
  };

  // Helper to get team member image with fallback based on role
  const getTeamMemberImage = (imageUrl, role, index) => {
    if (imageUrl) return getImageUrl(imageUrl);
    
    // Use appropriate fallback based on role
    const roleMr = role?.[language] || role?.mr || '';
    
    if (roleMr.includes('सदस्य') || roleMr.includes('सदस्य')) {
      // Use sadasya images for members
      return sadasyaImages[index % sadasyaImages.length] || dummyImage;
    }
    
    // For gram sevak and adhikari, use dummy if no image
    return dummyImage;
  };

  // Get leadership data from API
  const leadershipData = data?.leadership;
  const sarpanch = leadershipData?.sarpanch;
  const teamMembers = leadershipData?.teamMembers || [];

  // Categorize team members by role
  const categorizeMembers = () => {
    const sadasyaMembers = [];
    let gramSevak = null;
    let adhikari = null;

    teamMembers.forEach((member) => {
      const roleMr = member.role?.[language] || member.role?.mr || '';
      const roleLower = roleMr.toLowerCase();

      if (roleLower.includes('ग्राम सेवक') || roleLower.includes('gram sevak') || roleLower.includes('gramsevak')) {
        gramSevak = member;
      } else if (roleLower.includes('अधिकारी') || roleLower.includes('adhikari') || roleLower.includes('ग्राम पंचायत अधिकारी')) {
        adhikari = member;
      } else {
        // Default to sadasya (member)
        sadasyaMembers.push(member);
      }
    });

    return { sadasyaMembers, gramSevak, adhikari };
  };

  const { sadasyaMembers, gramSevak, adhikari } = categorizeMembers();

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Heading with horizontal lines */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-teal-600"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mx-6 tracking-wide">
              नेतृत्व
            </h2>
            <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-teal-400 to-teal-600"></div>
          </div>

          {/* Descriptive Paragraph */}
          <p className="text-lg md:text-xl text-center text-gray-700 mb-16 max-w-3xl mx-auto leading-relaxed">
            आमचे आदरणीय सरपंच नेतृत्व समर्पण, प्रामाणिकपणा आणि विकासाच्या दृष्टिकोनाने करतात.
          </p>
          
          {loading ? (
            <div className="text-center py-12">
              <p className="text-lg text-gray-600">लोड होत आहे...</p>
            </div>
          ) : (
            <>
              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
                {/* Left Column - Sarpanch Card */}
                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                  <div className="p-2 bg-gradient-to-br from-teal-50 to-blue-50">
                    <div className="bg-white rounded-lg p-4">
                      <div className="mb-6 overflow-hidden rounded-lg shadow-md">
                          <img 
                            src={getSarpanchImage(sarpanch?.image)} 
                            alt={sarpanch?.role?.[language] || sarpanch?.role?.mr || 'सरपंच'} 
                            className="w-full h-[400px] object-cover object-center hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                            style={{ imageRendering: 'auto' }}
                            onError={(e) => {
                              // If image fails to load, use fallback
                              if (e.target.src !== sarpanchSogrusImage) {
                                e.target.src = sarpanchSogrusImage;
                              }
                            }}
                          />
                      </div>
                      <div className="text-center space-y-2">
                        <h3 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">
                          {sarpanch?.name?.[language] || sarpanch?.name?.mr || 'भास्करराव पुडलिकराव गांगुर्डे सरपंच'}
                        </h3>
                        <div className="inline-block px-4 py-1 bg-teal-100 rounded-full mb-2">
                          <p className="text-lg font-semibold text-teal-800">
                            {sarpanch?.role?.[language] || sarpanch?.role?.mr || 'सरपंच'}
                          </p>
                        </div>
                        {sarpanch?.village && (
                          <p className="text-base text-gray-600 font-medium">
                            {sarpanch.village?.[language] || sarpanch.village?.mr || ''}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Leadership Description Block */}
                <div className="bg-gradient-to-br from-teal-700 to-teal-900 rounded-xl shadow-xl p-8 md:p-10 flex items-center border border-teal-800">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-1 h-12 bg-white rounded-full"></div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">आमचे नेतृत्व</h3>
                    </div>
                    <p className="text-white text-lg md:text-xl leading-relaxed text-left">
                      {sarpanch?.description?.[language] || sarpanch?.description?.mr || 'गावाच्या सर्वांगीण विकासासाठी, शेतकऱ्यांच्या प्रगतीसाठी, महिला बालकांच्या कल्याणासाठी तसेच सामाजिक ऐक्य राखण्यासाठी आमचे सरपंच नेहमीच पुढाकार घेतात. ग्रामस्थांच्या सक्रिय सहभागाने, पंचायत प्रगती आणि एकतेसाठी काम करते.'}
                    </p>
                    <div className="pt-4 flex items-center gap-2">
                      <div className="w-8 h-0.5 bg-white"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-16 h-0.5 bg-white"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Members Section */}
              <div className="mt-24 md:mt-32 space-y-12">
                {/* Gram Sevak and Adhikari Section */}
                {true && (
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                      कार्यालयीन कर्मचारी
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                      {/* Gram Sevak Card - only show if adhikari is present, otherwise gram sevak goes in adhikari's spot */}
                      {gramSevak && adhikari ? (
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                          <div className="overflow-hidden">
                            <img 
                              src={getTeamMemberImage(gramSevak.image, gramSevak.role, 0)} 
                              alt={gramSevak.role?.[language] || gramSevak.role?.mr || 'ग्राम सेवक'} 
                              className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                              style={{ imageRendering: 'auto' }}
                              onError={(e) => {
                                if (e.target.src !== dummyImage) {
                                  e.target.src = dummyImage;
                                }
                              }}
                            />
                          </div>
                          <div className="p-6 text-center space-y-2">
                            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                              {gramSevak.name?.[language] || gramSevak.name?.mr || 'संपूर्ण नाव'}
                            </h3>
                            <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                              <p className="text-base font-semibold text-teal-800">
                                {gramSevak.role?.[language] || gramSevak.role?.mr || 'ग्राम सेवक'}
                              </p>
                            </div>
                            {gramSevak.village && (
                              <p className="text-sm text-gray-600 font-medium">
                                {gramSevak.village?.[language] || gramSevak.village?.mr || ''}
                              </p>
                            )}
                          </div>
                        </div>
                      ) : null}

                      {/* Adhikari Card - or Gram Sevak in this spot if adhikari not present */}
                      {adhikari ? (
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                          <div className="overflow-hidden">
                            <img 
                              src={getTeamMemberImage(adhikari.image, adhikari.role, 0)} 
                              alt={adhikari.role?.[language] || adhikari.role?.mr || 'अधिकारी'} 
                              className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                              style={{ imageRendering: 'auto' }}
                              onError={(e) => {
                                if (e.target.src !== dummyImage) {
                                  e.target.src = dummyImage;
                                }
                              }}
                            />
                          </div>
                          <div className="p-6 text-center space-y-2">
                            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                              {adhikari.name?.[language] || adhikari.name?.mr || 'संपूर्ण नाव'}
                            </h3>
                            <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                              <p className="text-base font-semibold text-teal-800">
                                {adhikari.role?.[language] || adhikari.role?.mr || 'अधिकारी'}
                              </p>
                            </div>
                            {adhikari.village && (
                              <p className="text-sm text-gray-600 font-medium">
                                {adhikari.village?.[language] || adhikari.village?.mr || ''}
                              </p>
                            )}
                          </div>
                        </div>
                      ) : gramSevak ? (
                        // Show Gram Sevak in Adhikari's spot if adhikari not present
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                          <div className="overflow-hidden">
                            <img 
                              src={getTeamMemberImage(gramSevak.image, gramSevak.role, 0)} 
                              alt={gramSevak.role?.[language] || gramSevak.role?.mr || 'ग्राम सेवक'} 
                              className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                              style={{ imageRendering: 'auto' }}
                              onError={(e) => {
                                if (e.target.src !== dummyImage) {
                                  e.target.src = dummyImage;
                                }
                              }}
                            />
                          </div>
                          <div className="p-6 text-center space-y-2">
                            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                              {gramSevak.name?.[language] || gramSevak.name?.mr || 'संपूर्ण नाव'}
                            </h3>
                            <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                              <p className="text-base font-semibold text-teal-800">
                                {gramSevak.role?.[language] || gramSevak.role?.mr || 'ग्राम सेवक'}
                              </p>
                            </div>
                            {gramSevak.village && (
                              <p className="text-sm text-gray-600 font-medium">
                                {gramSevak.village?.[language] || gramSevak.village?.mr || ''}
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        // Show dummy image if neither adhikari nor gram sevak present
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                          <div className="overflow-hidden">
                            <img 
                              src={dummyImage} 
                              alt="अधिकारी" 
                              className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                            />
                          </div>
                          <div className="p-6 text-center space-y-2">
                            <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                              संपूर्ण नाव
                            </h3>
                            <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                              <p className="text-base font-semibold text-teal-800">
                                ग्राम पंचायत अधिकारी
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Sadasya Members Section */}
                {(sadasyaMembers.length > 0 || teamMembers.length === 0) && (
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
                      ग्रामपंचायत सदस्य
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                      {sadasyaMembers.length > 0 ? (
                        sadasyaMembers.map((member, index) => (
                          <div 
                            key={member.id}
                            className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                          >
                            <div className="overflow-hidden">
                              <img 
                                src={getTeamMemberImage(member.image, member.role, index)} 
                                alt={member.role?.[language] || member.role?.mr || 'सदस्य'} 
                                className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                                loading="lazy"
                                style={{ imageRendering: 'auto' }}
                                onError={(e) => {
                                  // If image fails to load, use sadasya fallback
                                  const fallbackImage = sadasyaImages[index % sadasyaImages.length] || dummyImage;
                                  if (e.target.src !== fallbackImage) {
                                    e.target.src = fallbackImage;
                                  }
                                }}
                              />
                            </div>
                            <div className="p-6 text-center space-y-2">
                              <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                                {member.name?.[language] || member.name?.mr || 'संपूर्ण नाव'}
                              </h3>
                              <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                                <p className="text-base font-semibold text-teal-800">
                                  {member.role?.[language] || member.role?.mr || 'सदस्य'}
                                </p>
                              </div>
                              {member.village && (
                                <p className="text-sm text-gray-600 font-medium">
                                  {member.village?.[language] || member.village?.mr || ''}
                                </p>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        // Show default placeholder cards with sadasya images when no team members
                        [0, 1, 2, 3, 4, 5, 6].slice(0, Math.min(7, sadasyaImages.length)).map((index) => (
                          <div 
                            key={`placeholder-${index}`}
                            className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                          >
                            <div className="overflow-hidden">
                              <img 
                                src={sadasyaImages[index] || dummyImage} 
                                alt="सदस्य" 
                                className="w-full h-[350px] object-cover object-center hover:scale-110 transition-transform duration-500"
                                loading="lazy"
                              />
                            </div>
                            <div className="p-6 text-center space-y-2">
                              <h3 className="text-xl md:text-2xl font-bold text-blue-800 mb-2">
                                संपूर्ण नाव
                              </h3>
                              <div className="inline-block px-3 py-1 bg-teal-100 rounded-full mb-1">
                                <p className="text-base font-semibold text-teal-800">
                                  सदस्य
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
