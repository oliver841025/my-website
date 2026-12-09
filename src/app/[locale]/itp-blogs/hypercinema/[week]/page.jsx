import Week01 from './components/Week01';
import Week02 from './components/Week02';
import Week03 from './components/Week03';
import Week08 from './components/Week08';
import Week09 from './components/Week09';
import Week00 from './components/Week00';

const HypercinemaPage = ({ params }) => {
  const { week } = params;

  switch (week) {
    case 'week-01':
      return <Week01 />;
    case 'week-02':
      return <Week02 />;
    case 'week-03':
      return <Week03 />;
    case 'week-08':
      return <Week08 />;
    case 'week-09':
      return <Week09 />;
    case 'week-00':
      return <Week00 />;
    default:
      return <div>Cannot find {week}</div>;
  }
};

export default HypercinemaPage;
