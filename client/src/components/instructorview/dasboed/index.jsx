import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, Icon, Users } from "lucide-react";

function InstructorDashboard({ listofCourses }){

    function calculateTotalStudentProfit(){
        // Check if listofCourses exists and is an array
        if (!listofCourses || !Array.isArray(listofCourses) || listofCourses.length === 0) {
            console.log('No courses available for dashboard calculation');
            return {
                totalStudents: 0,
                toalProfit: 0,
                studentList: []
            };
        }

        try {
            const {totalStudents , toalProfit , studentList } = listofCourses.reduce((acc, course) => {
                // Add safety checks for course properties
                if (!course) return acc;

                const studentCount = course.student ? course.student.length : 0;
                const pricing = course.pricing || 0;

                acc.totalStudents += studentCount;
                acc.toalProfit += pricing * studentCount;

                if (course.student && Array.isArray(course.student)) {
                    course.student.forEach(student => {
                        if (student) {
                            acc.studentList.push({
                                courseTitle: course.title || 'Unknown Course',
                                studentName: student.studentName || 'Unknown Student',
                                studentEmail: student.studentEmail || 'No Email',
                            });
                        }
                    });
                }
                return acc;
            }, {
                totalStudents: 0,
                toalProfit: 0,
                studentList: []
            });

            return {
                totalStudents,
                toalProfit,
                studentList
            };
        } catch (error) {
            console.error('Error calculating dashboard stats:', error);
            return {
                totalStudents: 0,
                toalProfit: 0,
                studentList: []
            };
        }
           

       
    }

    const dashboardData = calculateTotalStudentProfit();

    const config = [
        {
            Icon : Users,
            label : "Total Students",
            value : dashboardData.totalStudents
        },{
            Icon : DollarSign,
            label : "Total Earnings",
            value : `$${dashboardData.toalProfit}`
        }
    ]
    return (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
             {
                 config.map((configItem,index)=>(
                    <Card key={index}    >
                        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <CardTitle className='text-sm font-medium'>
                                {
                                    configItem.label
                                }
                            </CardTitle>
                            <configItem.Icon className='h-4 w-4'/>
                            
                        </CardHeader>
                        <CardContent>
                                <div className="text-2xl font-bold">{configItem.value}</div>
                            </CardContent>
                    </Card>
                 ))
             }
             
        </div>

        {/* Student List Section */}
        <Card>
            <CardHeader>
                <CardTitle className="text-xl font-bold">
                    Student List ({dashboardData.studentList.length} students)
                </CardTitle>
            </CardHeader>
            <CardContent>
                {dashboardData.studentList.length > 0 ? (
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Course Enrolled</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dashboardData.studentList.map((student, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-medium">
                                            {student.studentName}
                                        </TableCell>
                                        <TableCell>
                                            {student.studentEmail}
                                        </TableCell>
                                        <TableCell>
                                            {student.courseTitle}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <Users className="mx-auto h-12 w-12 mb-4 opacity-50" />
                        <p className="text-lg font-medium">No students enrolled yet</p>
                        <p className="text-sm">Students will appear here when they purchase your courses</p>
                    </div>
                )}
            </CardContent>
        </Card>

     </div>
    )
} 
export default InstructorDashboard;
