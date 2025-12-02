import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Hello from './components/Hello';
import Reactdefault from './components/Reactdefault';
import ProfileCard from './components/ProfileCard';
import Button from './components/Button';
import CountButton from './components/CountButton';
import Lists from './components/Lists';
import StudentsTable from './components/StudentsTable';
import StudentCard from './components/StudentCard';
import Counter from './components/Counter';
import ColorPicker from './components/ColorPicker';
import Timer from './components/Timer';
import OnlineStatus from './components/OnlineStatus';
import Form from './components/Form';
import FormValidation from './components/FormValidation';
import Posts from './components/Posts';
import Products from './components/Products';



function App() {
  const students = [
    { id: 1, name: "John", course: "React", score: 85 },
    { id: 2, name: "Mary", course: "Python", score: 92 },
    { id: 3, name: "Kevin", course: "JavaScript", score: 78 }
  ];
  return (
    <div className="App">
      <Products></Products>

      <Posts></Posts>

      <FormValidation></FormValidation>

      <Form></Form>

      <OnlineStatus></OnlineStatus>

      <Timer></Timer>

      <ColorPicker></ColorPicker>

      <Counter></Counter>
      
      {students.map((student) => (
        <StudentCard key={student.id} props={student}></StudentCard>
      ))}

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
