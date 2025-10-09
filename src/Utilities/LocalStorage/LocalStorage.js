const getLocalStorage = () => {
  const stringFromLocalStorage = localStorage.getItem("appIdList")
  if (stringFromLocalStorage) {
    const dataFromLocalStorage = JSON.parse(stringFromLocalStorage)
    return dataFromLocalStorage;
  } else {
    return [];
  }
}


const dataFromLocalStorage = getLocalStorage();
const addToLocalStorage = (id) => {
  console.log(dataFromLocalStorage);
  if (!dataFromLocalStorage.includes(id)) {
    dataFromLocalStorage.push(id)
  } else {
    alert("already installed")
  }
  const stringFromLocalStorage = JSON.stringify(dataFromLocalStorage)
  localStorage.setItem("appIdList", stringFromLocalStorage)
}

export { getLocalStorage, addToLocalStorage }

