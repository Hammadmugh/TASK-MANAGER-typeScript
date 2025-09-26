const promptSynch = require("prompt-sync");

const input = promptSynch();

enum Status {
  completed = "completed",
  pending = "pending",
}

type todo = {
  task: string;
  status: Status;
};

var datalist: todo[] = [];

const createtask = (data: todo): todo[] => {
  datalist.push(data);
  return datalist;
};

const deletetask = (data: todo["task"]): todo[] => {
  datalist = datalist.filter((value) => value.task !== data);
  return datalist;
};

const completedtask = (): todo[] => {
  const completed = datalist.filter(
    (value) => value.status === Status.completed
  );
  return completed;
};

const pendingtask = (): todo[] => {
  const pending = datalist.filter((value) => value.status === "pending");
  return pending;
};

var option: string = "";
const menu = () => {
  console.log(
    `    ///// Menu /////
    press 1 to create task
    press 2 to delete task
    press 3 to get completed tasks
    press 4 to get pending tasks
    press 5 to show all tasks
    press 6 to exit`
  );
};
while (option !== "6") {
  menu();
  option = input("Pick any of the above: ");
  switch (option) {
    case "1":
      const task: string = input("Enter task: ");
      const status: string = input(`
    Enter status: 
    1 for completed
    2 for pending
    Pick any of the above: `);
      var taskStatus: Status;
      switch (status) {
        case "1":
          taskStatus = Status.completed;
          break;
        case "2":
          taskStatus = Status.pending;
          break;
        default:
          console.log("Invalid status, defaulting to pending.");
          taskStatus = Status.pending;
          break;
      }
      const data: todo = { task: task, status: taskStatus };
      createtask(data);
      console.log("Task created...");
      break;
    case "2":
      console.log(datalist);
      const toBeDeleted: string = input("Enter task to be deleted: ");
      deletetask(toBeDeleted);
      console.log("Task deleted...");
      break;
    case "3":
      console.log(
        `
            Completed tasks are:
            `,
        completedtask()
      );
      break;
    case "4":
      console.log(
        `
            Pending tasks are:
            `,
        pendingtask()
      );
      break;
    case "5":
      console.log(
        `
        Tasks are: 
            `,
        datalist
      );
      break;
    case "6":
      console.log(`Exiting...`);
      break;
    default:
      console.log("Invalid option selected...");
      break;
  }
}
