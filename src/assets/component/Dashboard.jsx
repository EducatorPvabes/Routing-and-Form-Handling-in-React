function Dashboard({ userData }) {
  if (!userData) return <h2>No data found</h2>;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Name: {userData.name}</p>
      <p>Email: {userData.email}</p>
      Welcome to your dashboard, {userData.name}!
    </div>
  );
}

export default Dashboard;
