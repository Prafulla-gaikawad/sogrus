import PageHero from '../PageHero';
import Awards from '../Awards';
import historyImage from '../../images/history.jpg';

const AwardsPage = () => {
  return (
    <div>
      <PageHero 
        title="पुरस्कार / यशोगाथा" 
        subtitle="माहिती"
        image={historyImage}
      />
      <Awards />
    </div>
  );
};

export default AwardsPage;

