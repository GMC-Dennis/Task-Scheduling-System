class Task {
  constructor(name, start, end, priority) {
    this.name = name;
    this.start = start;
    this.end = end;
    this.priority = priority; 
  }
}

class TaskScheduler {
  constructor() {
    this.tasks = [];
  }
  addTask(name, start, end, priority) {
    const task = new Task(name, start, end, priority);
    this.tasks.push(task);
  }

  sortByStartTime() {
    this.tasks.sort((a, b) => a.start - b.start);
    return this.tasks;
  }

  groupByPriority() {
    const groups = {
      High: [],
      Medium: [],
      Low: []
    };

    for (let task of this.tasks) {
      if (groups[task.priority]) {
        groups[task.priority].push(task);
      }
    }

    return groups;
  }

  detectOverlaps() {
    if (this.tasks.length === 0) return [];

    this.sortByStartTime();

    const overlaps = [];

    for (let i = 0; i < this.tasks.length - 1; i++) {
      const current = this.tasks[i];
      const next = this.tasks[i + 1];

      if (current.end > next.start) {
        overlaps.push({
          task1: current,
          task2: next
        });
      }
    }

    return overlaps;
  }

  estimateMemoryUsage() {
    const approxBytesPerTask = 250; 
    return this.tasks.length * approxBytesPerTask;
  }

  printTasks() {
    console.log("Tasks:");
    for (let task of this.tasks) {
      console.log(`${task.name} [${task.start}-${task.end}] (${task.priority})`);
    }
  }
}

// tests

const scheduler = new TaskScheduler();

scheduler.addTask("Task A", 1, 4, "High");
scheduler.addTask("Task B", 3, 5, "Low");
scheduler.addTask("Task C", 6, 8, "Medium");
scheduler.addTask("Task D", 7, 9, "High");
scheduler.addTask("Task E", 10, 12, "Low");

console.log("\nALL TASKS");
scheduler.printTasks();

console.log("\nSORTED BY START TIME");
console.log(scheduler.sortByStartTime());

console.log("\nGROUPED BY PRIORITY");
console.log(scheduler.groupByPriority());

console.log("\nOVERLAPPING TASKS");
console.log(scheduler.detectOverlaps());

console.log("\nMEMORY ESTIMATE");
console.log(scheduler.estimateMemoryUsage(), "bytes");