
---


## 1-Recap

![[Pasted image 20261202145445.png]]


ده اسمه RAII

![[Pasted image 20261202145700.png]]

خد بالك انا مش هعرف اعمل COPY لل thread

![[Pasted image 20261202150249.png]]

خد بالك انواع ال lock دي مش بتعمل mutex جديد لانه ايه الفايده اصلا تعمله في scope صغير وتستخدمه فيه لا هيا بتستخدمه بس مش بتعمل جديد 

ال lazy lock هو الdefer

```c++

void Task()
{
    std::unique_lock<std::mutex> lock(mtx,std::defer_lock);

    // Non-critical section

    lock.lock();

    // Critical section

    lock.unlock();

    // Non-critical section
}
```


![[Pasted image 20261202151129.png]]

لازم الcounter يكون ب zero علشان ال producer يعرف يكتب تاني 

ال lock_shared مجرد انها بتعمل inc لل counter 

خد بالك مينفعش تكتب في ال shared lock 

![[Pasted image 20261202151621.png]]

![[Pasted image 20261202151701.png]]


## 2-Condition lock

![[Pasted image 20261202151938.png]]

خد بالك هو اسمه condition variable مش  condition lock لانه هو هنا مش بيعمل lock 


![[Pasted image 20261202152546.png]]


خد بالك لازم تعمل notify بعد ال unlock علشان كده هتحتاج scope علشان المشكلة دي تتحل علشان ميحصلش deadlock 

![[Pasted image 20261202152802.png]]

لازم اعمل wait على unique

دلوقت لو ال signal اتبعتت وانا مشفتهاش ايه الحل ؟ 

هحتاج اعمل prediction على طول استخدمه مع ال condition lock 

ال prediction ده عبارة عن code اصلا يعني هيستهلك CPU load يعني لازم اخليه كود قصير اوي علشان كل شويه هقوم وانفذه وارجع انام تاني بالمختصر هخليه flag 

خد بالك لو ال prediction ب true هروح اعمل lock على ال mutex 

دلوقت لو كان الshared var البدايه بتاعته ب 0 وخليته 100 وبعدين 200 كده ال prediction هيكون true على طول 

كده هيكون ال thread شغاله 24 ساعه 

عايزها شغاله on the change 

هحتاح يكون يعني var زياده 

![[Pasted image 20261202155526.png]]

هتستخدم class اسمه std::optional 

![[Pasted image 20261202162926.png]]


![[Pasted image 20261202164313.png]]

ليه مش عامل operator overload لل ++ ؟

افرض انه بدل ال int انت حاطط class معين وانت مش عارف overload لل ++ في ال class ده هتكون مشكلة 

![[Pasted image 20261202164630.png]]

هنعمل كده 

![[Pasted image 20261202164717.png]]

![[Pasted image 20261202165017.png]]

![[Pasted image 20261202165046.png]]


تخيل إن الـ Producer شيف في مطعم، والـ Consumer ويتر.

الـ Mutex هو المفتاح اللي بينظم الوصول لمكان استلام الأكل، والـ Condition Variable هي الجرس اللي الشيف بيضربه لما الأكل يكون جاهز. بدل ما الويتر يفضل واقف يسأل الشيف كل ثانية، يقدر ينتظر لحد ما الجرس يرن


![[Pasted image 20261202165150.png]]

![[Pasted image 20261202165218.png]]

![[Pasted image 20261202165252.png]]


```c++

void producer(void)
{
    while(true)
    {
        {
            std::lock_guard lck{mx};
            global=valueShared++;
        }

        cv.notify_one();

        std::this_thread::sleep_for(1s);
    }
}
```

![[Pasted image 20261202165356.png]]

![[Pasted image 20261202165422.png]]

هما منتظرين في queue

![[Pasted image 20261202165459.png]]


```c++
void consumer(void)
{
    while(true)
    {
        std::unique_lock lck{mx};

        cv.wait(lck,[]()
        {
            if(global.has_value())
                return true;
            else
                return false;
        });

        std::cout<<global.value()<<std::endl;
    }
}
```

![[Pasted image 20261202165609.png]]


![[Pasted image 20261202165629.png]]


![[Pasted image 20261202165749.png]]



![[Pasted image 20261202165842.png]]


الـ Condition Variable محتاجة تتحكم في الـ Lock أثناء حياة الـ Object نفسه.

![[Pasted image 20261202165910.png]]


```c++
#include <iostream>
#include <mutex>
#include <condition_variable>
#include <optional>
#include <thread>
#include <chrono>

using namespace std::chrono_literals;

int valueShared=10;

std::optional<int> global;

std::mutex mx;
std::condition_variable cv;

void producer(void)
{
    while(true)
    {
        {
            std::lock_guard lck{mx};
            global=valueShared++;
        }

        cv.notify_one();

        std::this_thread::sleep_for(1s);
    }
}

void consumer(void)
{
    while(true)
    {
        std::unique_lock lck{mx};

        cv.wait(lck,[]()
        {
            return global.has_value();
        });

        std::cout<<global.value()<<std::endl;

        global.reset();
    }
}

int main()
{
    std::thread t1(producer);
    std::thread t2(consumer);

    t1.join();
    t2.join();

    return 0;
}
```

ده الكود بعد التصحيح هتحتاج تضيف reset

![[Pasted image 20261202170244.png]]

مش هينفع اعمل reset هنا في السطر رقم 45  لانه بيشيل الvalue بتاعته خالص 

لازم ال reset تكون في ال scope بتاع ال lock 


![[Pasted image 20261202170750.png]]


![[Pasted image 20261202170807.png]]


![[Pasted image 20261202170832.png]]


يعني بيفحص الشرط **قبل ما ينام، وبعد كل مرة يصحى فيها**، مش أثناء النوم.

لو الـ Consumer نايم بالفعل، تغيير قيمة `global` مش هيصحيه تلقائيًا، حتى لو الـ Predicate بقى `true`.

لأن الـ Predicate مش بيراقب المتغير باستمرار. لازم يحصل إيقاظ علشان يفحصه مرة تانية.

### **الخلاصة**

احفظ الفرق ده:

**بدون Predicate:** استنى لحد ما تصحى، وبعدها كمل.

**باستخدام Predicate:** لو الشرط متحقق كمل، ولو مش متحقق نام، ولما تصحى افحص الشرط تاني قبل ما تكمل.

يعني الـ Predicate مش مسؤول عن إيقاظ الـ Thread، هو مسؤول عن تحديد هل الـ Thread مسموح له يكمل التنفيذ بعد الإيقاظ ولا لأ.


الـ **Wakeup** للـ Thread اللي واقف عند `cv.wait()` بيحصل في 3 حالات أساسية:

 **1. لما Thread تاني ينفذ** `notify_one()`

**2. لما Thread تاني ينفذ** `notify_all()`

 **3. حدوث Spurious Wakeup**

ودي حالة إن الـ Thread يصحى رغم إن محدش نفذ `notify_one()` أو `notify_all()`.

ده سلوك مسموح بيه في الـ C++ نتيجة آليات تنفيذ الانتظار في النظام، ومفيش توقيت محدد لحدوثه.

وده واحد من أهم أسباب استخدام الـ Predicate.

**واحدة من أهم فوائد الـ Predicate هي حل مشكلة الـ Missed Notification (أو Lost Wakeup).** لكن المهم تفهم إمتى الـ Notification ممكن تفوتك.

 **الحالة الأولى: بدون Predicate**

نفترض إن الـ Producer اشتغل قبل الـ Consumer.

![[Pasted image 20261202171621.png]]



![[Pasted image 20261202171643.png]]

![[Pasted image 20261202171702.png]]


![[Pasted image 20261202171744.png]]

![[Pasted image 20261202171836.png]]


![[Pasted image 20261202172221.png]]

انا بنتظر لمدة ثانيه لو مفيش notification هعمل sleep وامشي 



## 3-Try lock 

![[Pasted image 20261202172955.png]]


![[Pasted image 20261202173042.png]]


![[Pasted image 20261202173455.png]]

## 4-Return value from thread

![[Pasted image 20261202175948.png]] 
ال future value يعني حاجة هتيجي من المستقبل لانه الاتنين thread هتعمل run في نفس الوقت مس هينفع اوقف واحدة والتانيه لا 


![[Pasted image 20261203134421.png]]

هما فكروا بنفس الفكرة دي بالظبط فكرة الكاشير والreceipt

هو هنا هيديك الوصل لانه الdata مش هتكون جاهزة على طول 

![[Pasted image 20261203135043.png]]

دي اول طريقة لكن خد بالك هنا مفيش اي thread هت run 

دي مش ال thread 

![[Pasted image 20261203135215.png]]

انت كده بتعمل ال receipt بتاعك وهنا بيكون شايل ID 

هو بيكون مع ال thread اللي منتظرة الحاجة 

 ![[Pasted image 20261203135418.png]]


هنا انا كدة شغلتها 

![[Pasted image 20261203135519.png]]

دي هنا synch انا بقف هنا بستنى لحد ما الthread التانيه تكتب  يعني بفضل اعمل request كل شويه لحد ما يحط القهوة 

![[Pasted image 20261203135626.png]]

طلب ال order هو ال package task 

![[Pasted image 20261203140233.png]]


في سطر رقم 16 لازم اعمل std::move


![[Pasted image 20261203140519.png]]


![[Pasted image 20261203140620.png]]


![[Pasted image 20261203140712.png]]


![[Pasted image 20261203140943.png]]


![[Pasted image 20261203141129.png]]


![[Pasted image 20261203141158.png]]

مش بتعمل Blocking.

![[Pasted image 20261203141335.png]]


يعني الفرق الأساسي:

`get()` = Wait + Receive Result.

`wait()` = Wait Only.


![[Pasted image 20261203141433.png]]

![[Pasted image 20261203141629.png]]

```c++
if(receipt.wait_for(std::chrono::seconds(1))==std::future_status::ready)
{
    std::cout<<receipt.get();
}
else
{
    std::cout<<"Not ready yet";
}
```

![[Pasted image 20261203141726.png]]

![[Pasted image 20261203142130.png]]


![[Pasted image 20261203142414.png]]


دي بستخدمها مكان ال package task 

ال promise دي استخدمها ازاي ؟

ناخد بالك انه الpackage task كان جواها promise اللي كنت برجع بيه future 

لو انا مش مستخدم package task انا اللي هعمل ال promise 

![[Pasted image 20261203142942.png]]


الكود ده بيشرح طريقة تانية للتعامل مع الـ **Future في C++** باستخدام `std::promise` بدل `std::packaged_task`.

والفرق الأساسي بين الطريقتين إن هنا أنت بنفسك بتحدد إمتى وإيه القيمة اللي هتتحط في الـ Future.


![[Pasted image 20261203143330.png]]


![[Pasted image 20261203143346.png]]


![[Pasted image 20261203143403.png]]

![[Pasted image 20261203143453.png]]


![[Pasted image 20261203143523.png]]


![[Pasted image 20261203143536.png]]

![[Pasted image 20261203143612.png]]

![[Pasted image 20261203143644.png]]

![[Pasted image 20261203143657.png]]

![[Pasted image 20261203143717.png]]

```c++
#include <iostream>
#include <thread>
#include <future>
#include <chrono>
#include <utility>

int main(void)
{
    std::promise<int> emptyReceipt;

    std::future<int> receipt=emptyReceipt.get_future();

    auto worker=[](std::promise<int> prom)
    {
        std::this_thread::sleep_for(std::chrono::seconds(2));

        prom.set_value(10);
    };

    std::thread barista(worker,std::move(emptyReceipt));

    std::cout<<receipt.get()<<std::endl;

    barista.join();

    return 0;
}
```


![[Pasted image 20261203143812.png]]

![[Pasted image 20261203143829.png]]

![[Pasted image 20261203143854.png]]



![[Pasted image 20261203234557.png]]

دي طريقه مختلفه ب std::async  

هنا من غير join هيا بتعمل join لوحدها 

![[Pasted image 20261203234822.png]]

ده كده default برضوا 

![[Pasted image 20261203234907.png]]


ده كده مش هيعمل run لازم انا اقله اعمل run اول اشتغل 

هيعمل run اول ما اعمل receipt.get() 

دي اسمها lazy thread او ممكن نقول lazy run 

ال parameter الزيادة دول اسمه policy 

![[Pasted image 20261203235210.png]]


![[Pasted image 20261203235241.png]]


![[Pasted image 20261203235328.png]]


دي بتاخد 100% من ال CPU load

انا هنا بخلي ال thread في ال halt 

بتستخدم لو انا هعمل wait على flag في ال H.W

مستخدم بشكل كبير في ال embedded في الحاجات اللي مفيش فيها int مثلا 

![[Pasted image 20261204000945.png]]


شايف ال atomic هنا كل ما اجي اعمل access ليه هيعمل lock وبعدين unlock 


ده مثال احنا اشتغلنا عليه 

```c++
#include <iostream>
#include <thread>
#include <mutex>
#include <vector>
#include <atomic>
#include <future>


class Account {
    public:
        void deposit(int amount)
        {
            std::lock_guard<std::mutex> lck{mtx};
            balance += amount;
            operation++;
        }
        bool withdraw(int amount)
        {
            if(balance < amount)
            {
                return false;
            }
            else
            {
                std::lock_guard<std::mutex> lck{mtx};
                std::this_thread::sleep_for(std::chrono::seconds(2));
                balance -= amount;
                operation++;
            }
            return true;
        }
        int getBalance() {
            std::lock_guard<std::mutex> lck{mtx};
            return balance;
        }
    private:
        std::mutex mtx;
        int balance = 0;
        std::atomic_uint32_t operation = 0;
}; 

int main(void) {
    Account account_;
    std::vector<std::thread> childrens;

    for(int i = 0; i < 4; i++)
    {
        childrens.emplace_back([&account_](){
            for(int k = 0; k < 100000; k++)
            {
                account_.deposit(1);
            }
        });
    }

    for(auto& t : childrens){
        t.join();
    }

    auto done = std::async(std::launch::async, &Account::withdraw, &account_, 5000);
    std::this_thread::sleep_for(std::chrono::milliseconds(50));
    std::cout << account_.getBalance();

}

```



لازم ابعت الobject في ال async 

![[Pasted image 20261204002642.png]]

![[Pasted image 20261204002731.png]]

