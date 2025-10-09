const getLocalStorage = () => {
  const stringFromLocalStorage = localStorage.getItem("appIdList");
  if (stringFromLocalStorage) {
    const dataFromLocalStorage = JSON.parse(stringFromLocalStorage);
    return dataFromLocalStorage;
  } else {
    return [];
  }
}


const addToLocalStorage = (id) => {
  const dataFromLocalStorage = getLocalStorage();
  if (!dataFromLocalStorage.includes(id)) {
    dataFromLocalStorage.push(id)
  } else {
    alert("already installed")
  }
  const stringFromLocalStorage = JSON.stringify(dataFromLocalStorage);
  localStorage.setItem("appIdList", stringFromLocalStorage);
}

const removeFromLocalStorage = (id) => {
  const dataFromLocalStorage = getLocalStorage();
  const updatedData = dataFromLocalStorage.filter(appId => appId !== id);
  const stringFromLocalStorage = JSON.stringify(updatedData);
  localStorage.setItem("appIdList", stringFromLocalStorage);
};

export { getLocalStorage, addToLocalStorage, removeFromLocalStorage }

