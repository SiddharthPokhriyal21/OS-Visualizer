
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Clock, Hourglass, BarChart2, ListTodo, Zap, PieChart } from "lucide-react";

const About = () => {
  return (
    <>
      <AppSidebar />
      <div className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">About</h1>
            <p className="text-muted-foreground mt-1">
              Learn about CPU scheduling algorithms and this visualizer
            </p>
          </div>
          <SidebarTrigger>
            <Button variant="outline" size="icon">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </SidebarTrigger>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-8 shadow-lg border border-purple-100">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
              <div className="bg-vivid-purple p-4 rounded-full shadow-md flex items-center justify-center">
                <Cpu className="h-12 w-12 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-vivid-purple to-blue-500">CPU Scheduling Algorithm Visualizer</h2>
                <p className="text-lg mt-2 text-gray-700 leading-relaxed">
                  This interactive tool helps you understand CPU scheduling algorithms through visual demonstrations. 
                  Explore different algorithms, analyze their efficiency, and gain insights into their performance characteristics.
                </p>
              </div>
            </div>
            
            <div className="prose max-w-none">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100 mb-8 animate-fade-in">
                <h3 className="text-2xl font-semibold text-vivid-purple mb-4 flex items-center">
                  <Clock className="h-6 w-6 mr-2" /> 
                  Key Metrics Explained
                </h3>
                
                <div className="mt-4 grid md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-lg bg-purple-50 border border-purple-100 hover:shadow-md transition-all hover:scale-[1.02] hover:bg-purple-100/50">
                    <h4 className="font-medium text-lg text-vivid-purple">Waiting Time</h4>
                    <p className="text-gray-700">The time a process spends waiting in the ready queue before execution.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-blue-50 border border-blue-100 hover:shadow-md transition-all hover:scale-[1.02] hover:bg-blue-100/50">
                    <h4 className="font-medium text-lg text-blue-600">Turnaround Time</h4>
                    <p className="text-gray-700">The total time taken from submission to completion of a process.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-green-50 border border-green-100 hover:shadow-md transition-all hover:scale-[1.02] hover:bg-green-100/50">
                    <h4 className="font-medium text-lg text-green-600">Response Time</h4>
                    <p className="text-gray-700">The time from process submission to the first CPU response.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-amber-50 border border-amber-100 hover:shadow-md transition-all hover:scale-[1.02] hover:bg-amber-100/50">
                    <h4 className="font-medium text-lg text-amber-600">CPU Utilization</h4>
                    <p className="text-gray-700">The percentage of time the CPU is busy processing tasks.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100 mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <h3 className="text-2xl font-semibold text-vivid-purple mb-4 flex items-center">
                  <ListTodo className="h-6 w-6 mr-2" /> 
                  Implemented Algorithms
                </h3>
                
                <div className="mt-4 grid md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-purple-50 border border-purple-100">
                    <h4 className="font-medium text-lg text-vivid-purple">First Come First Serve (FCFS)</h4>
                    <p className="text-gray-700">Processes are executed in order of arrival. Simple but can lead to the convoy effect where short processes wait behind long ones.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-blue-50 border border-blue-100">
                    <h4 className="font-medium text-lg text-blue-600">Shortest Job First (SJF)</h4>
                    <p className="text-gray-700">Prioritizes processes with the shortest execution time. Optimal for minimizing average waiting time but can cause starvation.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-green-50 border border-green-100">
                    <h4 className="font-medium text-lg text-green-600">Round Robin (RR)</h4>
                    <p className="text-gray-700">Allocates a fixed time quantum to each process in a circular queue. Fair but performance depends on quantum size.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-amber-50 border border-amber-100">
                    <h4 className="font-medium text-lg text-amber-600">Longest Job First (LJF)</h4>
                    <p className="text-gray-700">Prioritizes processes with the longest execution time. Generally not efficient but useful for comparison.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-pink-50 border border-pink-100">
                    <h4 className="font-medium text-lg text-pink-600">Priority Scheduling</h4>
                    <p className="text-gray-700">Executes processes based on priority values. Flexible but can lead to starvation of low-priority processes.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-cyan-50 border border-cyan-100">
                    <h4 className="font-medium text-lg text-cyan-600">Shortest Remaining Time First (SRTF)</h4>
                    <p className="text-gray-700">Preemptive version of SJF. Switches to a shorter job if one arrives.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg shadow-sm bg-gradient-to-br from-white to-orange-50 border border-orange-100">
                    <h4 className="font-medium text-lg text-orange-600">Longest Remaining Time First (LRTF)</h4>
                    <p className="text-gray-700">Preemptive version of LJF. Switches to a longer job if one arrives.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-sm border border-purple-100 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <h3 className="text-2xl font-semibold text-vivid-purple mb-4 flex items-center">
                  <Zap className="h-6 w-6 mr-2" />
                  Using the Visualizer
                </h3>
                
                <div className="bg-gradient-to-r from-vivid-purple to-blue-500 p-1 rounded-lg mb-6">
                  <div className="bg-white p-5 rounded-md">
                    <ol className="list-decimal list-inside space-y-3 text-gray-700">
                      <li className="p-2 hover:bg-purple-50 rounded-md transition-colors">Select an algorithm from the sidebar</li>
                      <li className="p-2 hover:bg-purple-50 rounded-md transition-colors">Add processes with their arrival times and burst times</li>
                      <li className="p-2 hover:bg-purple-50 rounded-md transition-colors">For Round Robin, set the time quantum</li>
                      <li className="p-2 hover:bg-purple-50 rounded-md transition-colors">Click "Run Simulation" to calculate results</li>
                      <li className="p-2 hover:bg-purple-50 rounded-md transition-colors">Use the playback controls to animate the visualization</li>
                      <li className="p-2 hover:bg-purple-50 rounded-md transition-colors">Analyze the results and performance metrics</li>
                    </ol>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <Button className="bg-vivid-purple hover:bg-purple-700 text-white">
                    Get Started Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
