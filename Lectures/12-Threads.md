
---

## 1-Recap

![[Pasted image 20261130031057.png]]

![[Pasted image 20261130031355.png]]


![[Pasted image 20261130031659.png]]

![[Pasted image 20261130031731.png]]


```c++
itn main(void)

{
[](){
};

}
```

![[Pasted image 20261130032048.png]]


![[Pasted image 20261130032440.png]]

![[Pasted image 20261130032554.png]]

```c++
#include <iostream>
#include <functional>

void Print(void)
{
    std::cout<<"Normal Function\n";
}

int main(void)
{
    std::function<void()> fun;

    fun=Print;
    fun();

    fun=[]()
    {
        std::cout<<"Lambda Function\n";
    };

    fun();
}
```


![[Pasted image 20261130032743.png]]

![[Pasted image 20261130032837.png]]

## 2-Multi-threading


![[Pasted image 20261130033221.png]]

![[Pasted image 20261130034500.png]]

لما بشغل الprogram او ممكن اقول عليه الapplication بيكون موجود في ال SSD بياخد منه نسخه يوديه ال RAM  ودي بتكون ال process

ال process هيا عباره عن ال elf file مش بنفذ فيها اي كود هيا حاجة بتتحط في الRAM فقط مش بتستهلك Core 

![[Pasted image 20261130035436.png]]


in embedded we have only one process 

ممكن اخلي الcore الواحد يعمل 3 threads مثلا لو لعبت في kernel بس هيكون بطئ جدا 

![[Pasted image 20261130233955.png]]

![[Pasted image 20261130234103.png]]


![[Pasted image 20261130234129.png]]


- **Concurrency:** Dealing with multiple tasks at once.
- **Parallelism:** Executing multiple tasks at the same time.


![[Pasted image 20261130234306.png]]

![[Pasted image 20261130234331.png]]

يعني الـ Multithreading بيصف **هيكلة البرنامج**، بينما الـ Concurrency والـ Parallelism بيصفوا **كيفية تقدم وتنفيذ المهام**.


![[Pasted image 20261130234449.png]]


الthread بتشيل callable 

ايه الفرق بين الthread & task هما كمصطلح هما نفس بعض لكن الtask بتكون موجودة لو خليت thread تعمل thread تانيه 

لو الthread بتعمل حاجات كتير جدا وانت عايز تقسم الشغل بتاعها قسمها ل tasks 

ممكن الthread وتاسكاتها لو عندها 3 تاسكات مثلا ممكن الاربعه يشتغلوا على4 cores 

![[Pasted image 20261130235258.png]]

لو عندك مثلا thread لل LCD هتعمل وحده لل QUEUE ووحده لل Fetch 

مختصر الكلام لو الthread بتعمل حاجات كتيره قسم ال thread لشوية tasks 


![[Pasted image 20261130235630.png]]

الsched هو اللي بيختار نشغل مين ونوقف مين هو انت مش عندك control امتى كل thread هتعمل run لو فيه core فاضي 

ازاي اتحكم مثلا اللي بيكتب hi يشغل الاول وبعده اللي بيكتب hello هنحتاج mutex

انت مش عندك control مين هيعمل run على الcore انت عندك بس request 

ال PCB دي اختصار ل Process control block 

![[Pasted image 20261201120928.png]]

ال process اللي في اليمين مش هتشوف ال global var لكن نفس ال thread لموجودة في نفس ال process هتعرف تشوفه 

الOS يعرف ال threads مش مهتم يعرف ال فيه threads مع بعض في نفس ال process ولا لا 

احنا ممكن نقسم الthreads على كذا process علشان لو حصل failure في process معينه البرنامج كله ميقفش 

الmulti-threading اسرع من ال multi-process   

انه تعمل run لكذا process دي اسمها micro-cells 

ممكن اعمل process تالته تعمل monitor للاتنين لو حصل اي مشكلة تقلك 


## 3-Threads in C++

![[Pasted image 20261201122151.png]]


لو انا عمل threads بال C الكود هيتغير من OS للتاني 

في ال C++ انا هكتب براحتي مش مهتم ايه ال OS 

كل APP فيه على الاقل thread وحده اللي هيا ال main 

الreturn 0 في ال main بتعمل kill لكل ال threads اللي عندك 

![[Pasted image 20261201131612.png]]

![[Pasted image 20261201131637.png]]

![[Pasted image 20261201131654.png]]

![[Pasted image 20261201131723.png]]

![[Pasted image 20261201131752.png]]


![[Pasted image 20261201131820.png]]

![[Pasted image 20261201131859.png]]


**الـ Thread اللي بيستدعي** `join()` **هو الوحيد اللي هيستنى**، وباقي الـ Threads بتكمل تنفيذها عادي.


![[Pasted image 20261201132141.png]]

![[Pasted image 20261201132226.png]]


![[Pasted image 20261201132553.png]]

خد بالك وانت بتعمل create لل threads انت بتستهلك وقت مش  بتتعمل على طول

## 4-Mutex

![[Pasted image 20261201133324.png]]


![[Pasted image 20261201133429.png]]



```C++

#include <iostream>
#include <thread>
using namespace std;

int Counter=0;

void Increment()
{
    for(int i=0;i<100000;i++)
    {
        Counter++;
    }
}

int main()
{
    thread t1(Increment);
    thread t2(Increment);

    t1.join();
    t2.join();

    cout<<Counter;

    return 0;
}
```

![[Pasted image 20261201133736.png]]

![[Pasted image 20261201133755.png]]

الاتنين قرأوا نفس القيمة، والاتنين كتبوا نفس النتيجة، وبالتالي ضاعت عملية زيادة.

```C++
#include <iostream>
#include <thread>
#include <mutex>
using namespace std;

int Counter=0;
mutex Mtx;

void Increment()
{
    for(int i=0;i<100000;i++)
    {
        Mtx.lock();

        Counter++;

        Mtx.unlock();
    }
}

int main()
{
    thread t1(Increment);
    thread t2(Increment);

    t1.join();
    t2.join();

    cout<<Counter;

    return 0;
}
```

![[Pasted image 20261201133927.png]]


![[Pasted image 20261201133958.png]]


```C++
#include <iostream>
#include <thread>
#include <mutex>
using namespace std;

int Balance=1000;
mutex Mtx;

void Withdraw(int Amount)
{
    Mtx.lock();

    if(Balance>=Amount)
    {
        Balance-=Amount;
        cout<<"Withdrawal successful\n";
    }
    else
    {
        cout<<"Insufficient balance\n";
    }

    Mtx.unlock();
}

int main()
{
    thread t1(Withdraw,700);
    thread t2(Withdraw,700);

    t1.join();
    t2.join();

    cout<<"Balance: "<<Balance;

    return 0;
}
```

![[Pasted image 20261201134136.png]]

![[Pasted image 20261201134227.png]]

```C++
void Task()
{
    // Normal Code

    {
        lock_guard<mutex> Guard(Mtx);

        // Critical Section
        Counter++;

    } // Automatic Unlock

    // Normal Code
}
```

الميزة إنك مش هتنسى تعمل `unlock()`، وحتى لو حصل Exception أثناء تنفيذ الجزء المحمي، الـ Mutex هيتحرر تلقائيًا عند تدمير الـ `Guard`.


**خد بالك من نقطة مهمة:** الـ Mutex مش بيمنع باقي الـ Threads من الشغل، هو بس بيمنع الـ Threads اللي بتحاول تعمل `lock()` لنفس الـ Mutex المشغول.

يعني لو عندك 10 Threads وواحد منهم عامل `lock()`، مش معنى كده إن الـ 9 الباقيين هيقفوا. اللي هيستنى فقط هو اللي محتاج يمتلك نفس الـ Mutex.

