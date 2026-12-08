
---

## 1-Recap 

كل ما تعمل workers الcode size مش هيزيد 

![[Pasted image 20261205170113.png]]

كده كاني بقول ال process هتشغل على اتنين core 

![[Pasted image 20261205170250.png]]

الsymmetric وقتها ال process ممكن تشتغل على اي وحدة 

## 1-intro in template

![[Pasted image 20261205170633.png]]

![[Pasted image 20261205211711.png]]

المشكلة في ال class انه ال template وحده لكن ال content لازم يكون ثابت 

![[Pasted image 20261205211902.png]]


![[Pasted image 20261205212021.png]]


![[Pasted image 20261205212150.png]]

![[Pasted image 20261205213326.png]]


![[Pasted image 20261205213537.png]]

ال type بتاعي بديه اسم 

![[Pasted image 20261205213852.png]]

![[Pasted image 20261205214016.png]]

ال compiler هو اللي بيعمل الكلام ده 

بس ليه الcompiler هو المسؤول عن كده 

![[Pasted image 20261205214934.png]]

 ال linker مش هيمسحها لانه طالما ال compiler عملها يعني اكيد هيحتاجها 

ال template هيا الحاجة الوحيدة اللي الكود بتاعها بيتحط في ال header 

لانه الكود مش مكتوب لسه الكود هيتكتب من ال compiler 

لانه اي حد هيعمل include هيشوف هل ال code فيه حاجة جديدة ويروح يعمل compile تاني 

![[Pasted image 20261206120058.png]]

![[Pasted image 20261206120338.png]]

هو كده هيضرب undefined reference مش هيلاقي ال function اللي اسمها add

![[Pasted image 20261206120436.png]]

ال compiler هيشوف هل فيه حد عايز الtemplate جوه ال file بتاعي ؟ هيلاقي انه لا هنا هيعمل neglect لل function دي 

![[Pasted image 20261206120604.png]]


![[Pasted image 20261206121107.png]]

![[Pasted image 20261206121229.png]]


![[Pasted image 20261206121306.png]]


![[Pasted image 20261206121414.png]]

![[Pasted image 20261206121927.png]]



![[Pasted image 20261206121951.png]]


![[Pasted image 20261206125016.png]]

كده انا بحدد الtype بتاعي 

![[Pasted image 20261206125056.png]]

## 3-class template

![[Pasted image 20261206125354.png]]

استخدم ال typename وخلاص 



![[Pasted image 20261206125551.png]]

متعملش الشكل ده 

![[Pasted image 20261206125655.png]]


![[Pasted image 20261206125725.png]]


![[Pasted image 20261206125836.png]]


الكود ده بيتكلم عن مفهوم في الـ C++ اسمه **Function Template Specialization**، يعني إنك تعمل نسخة مخصوصة من الـ Function Template لنوع بيانات معين.

![[Pasted image 20261206125912.png]]


![[Pasted image 20261206125938.png]]

![[Pasted image 20261206130029.png]]

![[Pasted image 20261206130059.png]]


![[Pasted image 20261206130124.png]]

![[Pasted image 20261206130143.png]]

![[Pasted image 20261206130200.png]]

![[Pasted image 20261206130235.png]]

![[Pasted image 20261206130336.png]]


![[Pasted image 20261206130405.png]]

بص، أنت مش لازم تكتب الـ **Function Template** والـ **Specialization** تحت بعض، ومش لازم حتى يكونوا في نفس الملف. لكن فيه قواعد بتحدد تقدر تكتب الـ Specialization فين.


![[Pasted image 20261206130724.png]]

![[Pasted image 20261206130733.png]]

لأن الـ `#include "add.h"` بيخلي محتوى الملف متاح للـ Compiler قبل ما يشوف الـ Specialization.

![[Pasted image 20261206130843.png]]

عندك 3 قواعد أساسية:

- الـ Compiler لازم يكون شاف الـ Primary Template أو تصريحها الأول.
    
- مينفعش تكتب الـ Specialization جوه جسم أي Function، زي `main()`.
    
- لازم الـ Specialization تكون متصرح بيها قبل أول استخدام يؤدي إلى توليد النسخة العامة لنفس النوع.

![[Pasted image 20261206130919.png]]

ده كود صحيح، مفيش أي مشكلة.

![[Pasted image 20261206130950.png]]

![[Pasted image 20261206131025.png]]

![[Pasted image 20261206131058.png]]

![[Pasted image 20261206131114.png]]

![[Pasted image 20261206131133.png]]

![[Pasted image 20261206131458.png]]

![[Pasted image 20261206131551.png]]

![[Pasted image 20261206131617.png]]

![[Pasted image 20261206131657.png]]

![[Pasted image 20261206131722.png]]

أما `T& item` فمعناها إن الـ Parameter بيتاخد بالـ Reference، بدل ما تعمل نسخة منه عند استدعاء الـ Function، لكن `push_back(item)` نفسها بتخزن نسخة منه داخل الـ Vector.

![[Pasted image 20261206131834.png]]

![[Pasted image 20261206131851.png]]

![[Pasted image 20261206131938.png]]

![[Pasted image 20261206132019.png]]


```
T& Stack<T>::pop() 
Stack<int> s1; 
```


بص، سبب كتابة `<T>` في الحالة الأولى و`<int>` في الحالة التانية هو إن `Stack` مش Class عادي، ده **Class Template**.

لكن كل واحدة فيهم ليها وظيفة مختلفة.

![[Pasted image 20261206132334.png]]

![[Pasted image 20261206132322.png]]


![[Pasted image 20261206132418.png]]

![[Pasted image 20261206132439.png]]

![[Pasted image 20261206132456.png]]

![[Pasted image 20261206132545.png]]

![[Pasted image 20261206132618.png]]

![[Pasted image 20261206132702.png]]


اي حاجة بره الscope ده مش هتعرف ال T خلاص 

![[Pasted image 20261206132837.png]]

ممكن اعمل كده عادي 

![[Pasted image 20261206132929.png]]

لو مكتبتش ال
```
<int>
```


اللي جنب ال print انا كده مش هعرف ال type بتاع ال A


![[Pasted image 20261206134331.png]]

![[Pasted image 20261206134630.png]]

حاجه زي دي ممكنه عادي 

![[Pasted image 20261207001356.png]]


![[Pasted image 20261207001501.png]]

![[Pasted image 20261207001554.png]]

![[Pasted image 20261207001613.png]]

![[Pasted image 20261207001652.png]]

![[Pasted image 20261207001704.png]]

![[Pasted image 20261207001726.png]]

![[Pasted image 20261207001801.png]]

![[Pasted image 20261207001826.png]]

![[Pasted image 20261207001841.png]]

![[Pasted image 20261207002041.png]]

![[Pasted image 20261207002113.png]]

![[Pasted image 20261207002200.png]]


![[Pasted image 20261207002903.png]]

![[Pasted image 20261207002916.png]]

ده الحل الوحيد ليها 

![[Pasted image 20261207003103.png]]

![[Pasted image 20261207003114.png]]



## 4-Multiple Template arguments


![[Pasted image 20261207003313.png]]


![[Pasted image 20261207003355.png]]

![[Pasted image 20261207003507.png]]

![[Pasted image 20261207004057.png]]


![[Pasted image 20261207004357.png]]

دي نفس الحاجة بس STL

![[Pasted image 20261207004532.png]]

![[Pasted image 20261207004546.png]]


![[Pasted image 20261207004725.png]]

![[Pasted image 20261207004748.png]]

![[Pasted image 20261207004810.png]]


![[Pasted image 20261207004823.png]]

![[Pasted image 20261207004848.png]]


دي كده مشكلة طيب انا لو عايزة يرجع ال TYPE الكبير 

![[Pasted image 20261207004947.png]]

ده الحل 

![[Pasted image 20261208163549.png]]

![[Pasted image 20261208163709.png]]

ال template بيتبع ال {} اللي بعديه على طول 

![[Pasted image 20261208163816.png]]

علشان تتعامل مع الtemplate لازم تعمل Instantiate  يعني بدل ما يكون template يكون كود مكتوب فعلا 

![[Pasted image 20261208164103.png]]

![[Pasted image 20261208164249.png]]

ال compiler عمره ما هيعرف انه انا مستخدم ال template في ال main.c وعامل ال implementation في ال code1.cpp مثلا دي مشكلة هيشوف انه محدش بيستخدمه في ال code1.cpp فيروح يشيله على طول 

![[Pasted image 20261208164818.png]]

ال compiler هو اللي بيخش يشوف انا هرجع ايه 

![[Pasted image 20261208164926.png]]


![[Pasted image 20261208164956.png]]

دي كده مش هتعدي هو مش هيعرف هيعملهم ايه 

![[Pasted image 20261208165034.png]]

![[Pasted image 20261208165111.png]]

![[Pasted image 20261208165129.png]]


![[Pasted image 20261208165140.png]]

![[Pasted image 20261208165217.png]]

نفس الكلام ده كان بيحصل مع ال mutex من غير ما احدد ال type 

![[Pasted image 20261208165252.png]]

كده عادي برضوا 

![[Pasted image 20261208165410.png]]

كده لازم في ال smart pointer برضوا 

![[Pasted image 20261208165507.png]]

ده بالنسبة له address لا اكثر ولا اقل علشان كده معرفش

![[Pasted image 20261208165658.png]]

كده انت عملت ال lock guard بتاعك 

![[Pasted image 20261208165730.png]]

هنسميه 2 علشان التعارض 

![[Pasted image 20261208165754.png]]

كده كده غلط تماما طبعا 

![[Pasted image 20261208165815.png]]

## 5-Reference in Template

![[Pasted image 20261208170813.png]]


![[Pasted image 20261208170958.png]]

انا عايز اقول انه ال Tعبارة عن حاجة هتستقبل L-VALUE 

![[Pasted image 20261208171150.png]]


![[Pasted image 20261208171204.png]]


![[Pasted image 20261208171214.png]]

![[Pasted image 20261208171236.png]]

![[Pasted image 20261208171330.png]]

ده هدفي اللي انا عايز اعمل فوق في التعليق


![[Pasted image 20261208171414.png]]

انا عايز اعمل object هيرجع type الtype ده هيكون بعد ما ال& بتاعه اتشال 


![[Pasted image 20261208171651.png]]

انا عايز ال h هنا ترجع على انها int بس من int&& 

الفكرة كلها انا عايز اشيل ال reference 

![[Pasted image 20261208171913.png]]

![[Pasted image 20261208172014.png]]


انا كده عملت struct بياخد مني int 

ال R بقى فيها int دلوقت 

![[Pasted image 20261208172106.png]]

24 و23 نفس بعض بالظبط 

![[Pasted image 20261208172142.png]]


الفكرة بقى انا عايز السطر ده يعدي 

انا عايز اشيل من ال T ال& خالص 

![[Pasted image 20261208172404.png]]

السطر رقم 28 هينادي على الtemplate الموجود في 17 ال A هنا هتكون عبارة عن int

![[Pasted image 20261208172459.png]]

![[Pasted image 20261208172514.png]]

كده انا شلت ال && عادي برضوا مع B 

كده انا عملت struct هيشيل ال reference خالص 

![[Pasted image 20261208172719.png]]

![[Pasted image 20261208172752.png]]

شوف الفرق هنا 

![[Pasted image 20261208172931.png]]

اللي في السطور من 10 الى 12 هيا الاصل لو شلتها كله هيضرب 

![[Pasted image 20261208173310.png]]

اللي فوق generic اللي تحت لا 

![[Pasted image 20261208173357.png]]

![[Pasted image 20261208173419.png]]

![[Pasted image 20261208173555.png]]


![[Pasted image 20261208180200.png]]

انا بعد ما اخش ال function مش هعرف اميز ال x دي عبارة عن LV او RV 

![[Pasted image 20261208180314.png]]

فوق هنادي على ال move ctor اللي تحت هنادي على copy ctor 

![[Pasted image 20261208180532.png]]



