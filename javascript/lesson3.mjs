function wait() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Done waiting"), 1000);
  });
}

wait().then((result) => {
  console.log(result);
});

async function run() {
  try {
    const result = await wait();
    console.log(result);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

run();



async function getUser(){
     try {
    // your fetch lines here
  
const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

if (!response.ok) {
  throw new Error("Request failed");
}
    
const data = await response.json();
console.log(data.name);
    }
catch (error) {
    console.log("Error:", error.message);
  }
}

getUser();