describe("Task Board", function() {
  it("should be able to create a new task", function() {
    // initial state
    const initialTaskCount = getTaskCount();

    // action
    createTask("New Task", "Task Description");

    // assertions
    expect(getTaskCount()).toBe(initialTaskCount + 1);
  });
});
