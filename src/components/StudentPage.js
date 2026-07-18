import Header from './Header';
import StudentCard from './StudentCard';
import StudentList from './StudentList';
import Counter from './Counter';
import TitleUpdater from './TitleUpdater';
import Clock from './Time';
import UserGreeting from './UserGreeting';
import RegistrationForm from './RegistrationForm';
import LiveStudentList from './LiveStudentList';

function StudentPage(){
    return(
        <div>
            <UserGreeting isLoggedIn={true} />
            <Header />
            {/* <h2>Current Students</h2>

            <StudentCard
              name="Alice Wonderland"
              studentId="S001"
              major="Computer Science"
            />

            <StudentCard
              name="Bob Builder"
              studentId="S002"
              major="Civil Engineering"
            />

            <StudentCard
              name="Charlie Chocolate"
              studentId="S003"
              major="Culinary Arts"
            /> */}

            {/* Forms Section */}
            <h2>Student Registration</h2>
            <RegistrationForm />

            <h2>Student List (Live from django)</h2>
            <LiveStudentList />

            {/* Counter Section (Session-1 Demo)-useState */}
            <h2>Attendance Counter</h2>
            <Counter />

            <h2>Student Data (API Simulation)</h2>
            <StudentList />

            {/* Title Updater -useEffect (on change) */}
            <h2>Click Tracker (Updates Tab Title)</h2>
            <TitleUpdater />

            {/* Digital Clock (Lab)-useEffect (continuous running) */}
            <h2>Live Digital Clock</h2>
            <Clock />
          </div>


    )
}
export default StudentPage;