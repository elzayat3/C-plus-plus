
#include<thread>
#include <iostream>

int global=0;


int flag=1;
int main()
{

    std::thread p([](){
        //std::cout<<"brother"<<std::endl;

        for(int i=0;i<100000;)
        {
            if(flag==1)
            {
                global++;
                flag=0;
                i++;
            }
        }
       
    });
    //p.join();

    std::thread p2([](){
        //std::cout<<"brother"<<std::endl;
        for(int i=0;i<100000;)
        {
            if(flag==0)
            {
                global++;
                flag=1;
                i++;
            }
            
        }
    });
    p.join();
    p2.join();

    std::cout<<global<<std::endl;


    return 0;

}