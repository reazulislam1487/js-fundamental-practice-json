async function fetchData() {
  const res = await fetch("/jsonData.txt");
  const data = await res.json();
  console.log(data);

  // Example: Show in div
  const output = `
        <p><b>Name:</b> ${data.name}</p>
        <p><b>Age:</b> ${data.age}</p>
      `;
  

  document.getElementById("demo").innerHTML = output;
  
}
fetchData();
