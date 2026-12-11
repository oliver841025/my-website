import Week01 from './components/Week01';
import Week02 from './components/Week02';
import Week03 from './components/Week03';
import Week04 from './components/Week04';
import Week05 from './components/Week05';
import Week06 from './components/Week06';
import Week07 from './components/Week07';
import Week08 from './components/Week08';
import Week09 from './components/Week09';
import Week10 from './components/Week10';
import Week11 from './components/Week11';
import Week12 from './components/Week12';
import Week13 from './components/Week13';
import Week14 from './components/Week14';



const PcomPage = ({ params }) => {
  const { week } = params;

  switch (week) {
    case 'week-01':
      return <Week01 />;
    case 'week-02':
      return <Week02 />;
    case 'week-03':
      return <Week03 />;
    case 'week-04':
        return <Week04 />;
    case 'week-05':
        return <Week05 />;
    case 'week-06':
      return <Week06 />;
    case 'week-07':
      return <Week07 />;
    case 'week-08':
      return <Week08 />;
    case 'week-09':
        return <Week09 />;
    case 'week-10':
        return <Week10 />;
    case 'week-11':
        return <Week11 />;
    case 'week-12':
        return <Week12 />;
    case 'week-13':
        return <Week13 />;
    case 'week-14':
        return <Week14 />;
    default:
      return <div>Cannot find {week}</div>;
  }
};

export default PcomPage;
