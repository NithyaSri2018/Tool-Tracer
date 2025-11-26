import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch, useHistory } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import IssueToolsInShift from './pages/IssueToolsInShift';
import ReceiveToolsInShift from './pages/ReceiveToolsInShift';
import IssueToolsOnLoan from './pages/IssueToolsOnLoan';
import ReceiveToolsOnLoan from './pages/ReceiveToolsOnLoan';
import AddToolsToInventory from './pages/AddToolsToInventory';
import CreateBoxSet from './pages/CreateBoxSet';
import ViewBoxSet from './pages/ViewBoxSet';
import ViewToolsInventory from './pages/ViewToolsInventory';
import UserManagement from './pages/UserManagement';
import UserProfile from './pages/UserProfile';
import ToolHistory from './pages/ToolHistory';
import ShiftClosureReport from './pages/ShiftClosureReport';
import ToolUsageReport from './pages/ToolUsageReport';
import MaintenanceReport from './pages/MaintenanceReport';
import AircraftWiseToolView from './pages/AircraftWiseToolView';
import ChangePassword from './pages/ChangePassword';
import Signup from './pages/Signup';
import SignupSuccess from './pages/SignupSuccess';
import PrivateRoute from './components/common/PrivateRoute';
import { getCurrentUser, logout } from './utils/authService';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Home from './pages/Home';
import DemoDashboard from './pages/DemoDashboard';
import About from './pages/About';
import Contact from './pages/Contact';

const SessionChecker: React.FC = () => {
  const history = useHistory();
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      logout();
      history.replace('/login');
    }
  }, [history]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <SessionChecker />
      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/demo" component={DemoDashboard} />
        <Route path="/about/:feature" component={About} />
        <Route path="/contact" component={Contact} />
        <PrivateRoute path="/dashboard" component={Dashboard} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Signup} />
        <Route path="/signup" component={Signup} />
        <Route path="/signup-success" component={SignupSuccess} />
        <Route path="/forgot-password" component={ForgotPassword} />
        <Route path="/reset-password" component={ResetPassword} />
        {/* Tool Issue Subpages */}
        <PrivateRoute path="/tool-issue/in-shift" component={IssueToolsInShift} />
        <PrivateRoute path="/tool-issue/receive-in-shift" component={ReceiveToolsInShift} />
        <PrivateRoute path="/tool-issue/on-loan" component={IssueToolsOnLoan} />
        <PrivateRoute path="/tool-issue/receive-on-loan" component={ReceiveToolsOnLoan} />
        {/* TMS Subpages */}
        <PrivateRoute path="/tms/add-inventory" component={AddToolsToInventory} />
        <PrivateRoute path="/tms/create-box-set" component={CreateBoxSet} />
        <PrivateRoute path="/tms/view-box-set" component={ViewBoxSet} />
        <PrivateRoute path="/tms/view-inventory" component={ViewToolsInventory} />
        {/* User Subpages */}
        <PrivateRoute path="/user/management" component={UserManagement} />
        <PrivateRoute path="/user/profile" component={UserProfile} />
        <PrivateRoute path="/user/tool-history" component={ToolHistory} />
        {/* Reports Subpages */}
        <PrivateRoute path="/reports/shift-closure" component={ShiftClosureReport} />
        <PrivateRoute path="/reports/tool-usage" component={ToolUsageReport} />
        <PrivateRoute path="/reports/maintenance" component={MaintenanceReport} />
        <PrivateRoute path="/reports/aircraft-wise" component={AircraftWiseToolView} />
        {/* Account */}
        <PrivateRoute path="/change-password" component={ChangePassword} />
      </Switch>
    </Router>
  );
};

export default App;