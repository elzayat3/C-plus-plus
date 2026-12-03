
---


## 1-Recap

![[Pasted image 20261201151028.png]]

![[Pasted image 20261201151310.png]]

![[Pasted image 20261201151621.png]]

**POSIX = Portable Operating System Interface**

هنفهمه قدام 

بس في الbare metal فيه دلوقت ناس بتحرق عليه 3 elf file الموضوع بقى معقد جدا 

![[Pasted image 20261201152232.png]]


## 2-CPP Threads

![[Pasted image 20261201153736.png]]

![[Pasted image 20261201153843.png]]

![[Pasted image 20261201154056.png]]

![[Pasted image 20261201154147.png]]

خد بالك ال thread بتخلص مع نهاية ال scope بتاعها 
![[Pasted image 20261201154605.png]]



![[Pasted image 20261201154714.png]]


![[Pasted image 20261201154955.png]]

ال join كانها while 1 بقله استنى ال thread دي تخلص 

الreturn 0 بترجع لل start up code وهو هناك هيعمل kill للprocess 

![[Pasted image 20261201155356.png]]

![[Pasted image 20261201155508.png]]

اول ما اعمل call لل dtor ال linux هيروح يقول لل  core اعمل kill  لل thread  دي 

مش هيعمل read from .text تاني خلاص 

ال detach بعملها في الحاجات اللي بتكون مش ضرورية اوي بتكون كانها flag كده 

![[Pasted image 20261201160125.png]]


![[Pasted image 20261201160200.png]]


![[Pasted image 20261201160441.png]]

السطر رقم 19 هو اللي السبب انه الpTh حصل لها kill بعد ما طلعنا من ال scope لو مش موجود هو هيعمل call لل dtor لكن مش هيعمل kill 


ال jthread بيكون موجود من c++ 20 

![[Pasted image 20261201161015.png]]

دي هنا بيضيف من عنده join 

![[Pasted image 20261201161147.png]]

![[Pasted image 20261201161245.png]]


انت ممكن تفكر فيها  انها كده 

![[Pasted image 20261201161430.png]]


![[Pasted image 20261201162035.png]]

ممكن تعمل كده عادي جدا 

![[Pasted image 20261201165226.png]]

![[Pasted image 20261201165302.png]]

![[Pasted image 20261201165321.png]]

![[Pasted image 20261201165400.png]]

![[Pasted image 20261201165608.png]]

![[Pasted image 20261201165624.png]]

![[Pasted image 20261201165647.png]]


```c++
#include <iostream>
#include <thread>
#include <functional>
using namespace std;

void Increment(int &Num)
{
    Num++;
}

int main()
{
    int X=10;

    thread t1(Increment,ref(X));

    t1.join();

    cout<<X;

    return 0;
}
```

![[Pasted image 20261201165755.png]]

![[Pasted image 20261201165816.png]]


![[Pasted image 20261201165832.png]]


![[Pasted image 20261201165911.png]]


![[Pasted image 20261201232844.png]]

![[Pasted image 20261202003631.png]]

![[Pasted image 20261202003804.png]]

يعني يا تعمل ده يا ده مينفعش تعمل الاتنين مع بعض هيطلع run time error 

![[Pasted image 20261202003842.png]]

هو  هنا بيقلك لازم تعمل ال join بالطريقة دي هو هنا الif دي مش هتكون ب true لانه هو عمل detach فوق 

محدش بيعمل detach في الاخر انت غالبا بتعملها مع الcreation 

![[Pasted image 20261202004159.png]]

خد بالك هو هنا هيعمل الjoin بالترتيب

![[Pasted image 20261202004402.png]]

## 3-Mutex

![[Pasted image 20261202005537.png]]

الlock انا بعمله على area مش variable 
![[Pasted image 20261202005815.png]]

 انا في حالة زي دي محتاج اعمل mutex واحد بس مش محتاج اعمل اتنين 

![[Pasted image 20261202010621.png]]

![[Pasted image 20261202010808.png]]


في ال unique في السيناريو التالت هنا بقول defer يعني اجل ال lock  لبعدين 

![[Pasted image 20261202011100.png]]

![[Pasted image 20261202011209.png]]

دائما لو هتيجي تعمل lock هتعمله بالطريقه دي بال scope 

![[Pasted image 20261202011312.png]]

ال cout هنا بتاخد وقت ايه الحل 

![[Pasted image 20261202011404.png]]

ده حلها 

ال unique لو غيرت ال guard وحطيت unique مش هتحس باي تغير حرفيا هيكون نفس الحاجة 

![[Pasted image 20261202012113.png]]

في السطر رقم 32 هنا معملش lock 

![[Pasted image 20261202012210.png]]

هعمل كده عادي جدا 

الunique بياخد lock واحد فقط مش اكتر من واحد 

ال scope هو الوحيد اللي بياخد اكتر من واحد 


![[Pasted image 20261202125130.png]]

![[Pasted image 20261202125411.png]]


## 4-shared lock 

ده بيستخدم في حالة لو كذا حد هيعمل read خد بالك read  مش write 

![[Pasted image 20261202125927.png]]

ال3 اللي عايزين يعملوا read هل منطقي انه كل واحده توقف التانيه ؟ 

عندك هنا 3 consumer و واحد producer 

ال shared lock بيكون shared على ال consumer مش shared على ال producer 

الاصح نقول انه shared على اللي عايز يعمل read مش write 

لازم هنا اللي هيعمل write يكون واحد فقط 

في الطبيعي ال3 اللي هيعملوا read مش هيشتغلوا مع بعض هيشتغلوا  ورى بعض ده لو انا عملت ال lock العادي 

![[Pasted image 20261202130354.png]]


![[Pasted image 20261202130544.png]]

![[Pasted image 20261202130749.png]]

عندي نوعين من ال lock هنا اللي هو lock عادي ده lock واحد هيعمل write وال lock shared ده لو عايز اعمل read 

![[Pasted image 20261202131025.png]]

ده كده مشكلة لانه الshared lock منتظر يعمل call لحاجه اسمها lock shared ودي مش موجودة في ال lock العادي 

![[Pasted image 20261202131247.png]]

طبعا ده مش هيطلع error بس انت لازم تخلي بالك متعملش كده 


![[Pasted image 20261202131444.png]]

انا هنا لو هعملها بالطريقه دي لازم انا اعمل create للobject بره وابعته انا هنا بعته ك temp object 

![[Pasted image 20261202131600.png]]

هنا هو هيكون مسؤول انه يعمله creation جوه 

هنا بعمل create ل object واحد  بس 

![[Pasted image 20261202131814.png]]

![[Pasted image 20261202131932.png]]

![[Pasted image 20261202131949.png]]

خد بالك ده bad design متعملش كده علشان نجرب بس بنعملها ابعد عن ال sleep 

![[Pasted image 20261202132054.png]]

واعملها في scope 

![[Pasted image 20261202132123.png]]


![[Pasted image 20261202132154.png]]

كان بيطلع run time error مع ال lock guard 

ليه بقى ؟

لانهم عايزين حاجه تعمل فيها unlock في الوقت اللي انت عايزة 

بس ممكن التلاته يشتغلوا معاك عادي 

![[Pasted image 20261202132615.png]]


![[Pasted image 20261202133310.png]]

![[Pasted image 20261202133415.png]]


![[Pasted image 20261202133507.png]]

![[Pasted image 20261202133447.png]]

![[Pasted image 20261202133532.png]]

![[Pasted image 20261202133559.png]]

![[Pasted image 20261202133654.png]]

![[Pasted image 20261202133746.png]]

![[Pasted image 20261202133831.png]]

![[Pasted image 20261202133846.png]]

![[Pasted image 20261202133937.png]]

![[Pasted image 20261202133953.png]]



## 5-Condition Lock


![[Pasted image 20261202135831.png]]

عايز لما ال value تتغير كله يطبع ال value الجديدة مش بطبعها وخلاص لازم يكون فيه تغيير 

من غير timing 

![[Pasted image 20261202140010.png]]


![[Pasted image 20261202140216.png]]

واحد من الconsumers مسمعش ال notification 

علشان كده لو هستخدم ال condition lock لازم اضيف prediction 

![[Pasted image 20261202140522.png]]


![[Pasted image 20261202140635.png]]


دلوقت فهمت ليه مينفعش هنا lock guard ؟

لانك عملت unlocked قبل ما الscope يخلص 

![[Pasted image 20261202140803.png]]

بالسطر رقم 43 انا كده بعمل notify 


![[Pasted image 20261202140957.png]]

![[Pasted image 20261202141027.png]]


![[Pasted image 20261202141046.png]]

![[Pasted image 20261202141106.png]]


