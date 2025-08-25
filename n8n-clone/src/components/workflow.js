class Workflow {
    constructor() {
        this.nodes = [];
    }

    addNode(node) {
        this.nodes.push(node);
    }

    removeNode(nodeId) {
        this.nodes = this.nodes.filter(node => node.id !== nodeId);
    }

    execute() {
        // Logic to execute the workflow
        console.log("Executing workflow with nodes:", this.nodes);
    }
}

export default Workflow;