import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Hello from './components/Hello';
import Reactdefault from './components/Reactdefault';
import ProfileCard from './components/ProfileCard';
import Button from './components/Button';
import CountButton from './components/CountButton';
import Lists from './components/Lists';
import StudentsTable from './components/StudentsTable';



function App() {
  return (
    <div className="App">
      <Reactdefault></Reactdefault>
      <Hello title="29"></Hello>
      {/* <Hello title="35"></Hello> */}
      <ProfileCard name="Joseph Kenta Aoyagi" title="29" profession="Front-end Developer"></ProfileCard>
      <ProfileCard name="Jane Doe" title="32" profession="Back-end Developer"></ProfileCard>
      <StudentsTable></StudentsTable>
      <Button></Button> 
      <CountButton></CountButton>
      <Lists></Lists>
    </div>
  );
}

export default App;
