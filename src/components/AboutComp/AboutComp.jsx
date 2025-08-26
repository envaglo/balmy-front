import "./AboutComp.css";
export default function AboutComp() {
  return (
    <section className="about">
      <div className="floating-elements">
        <div className="floating-perfume" style={{ fontSize: "3rem" }}>
          🌸
        </div>
        <div className="floating-perfume" style={{ fontSize: "2.5rem" }}>
          💫
        </div>
        <div className="floating-perfume" style={{ fontSize: "3.5rem" }}>
          🌺
        </div>
      </div>

      <div className="px-6 md:px-20">

        <div className="header">
          <h1 className="main-title">من نحن – شركات العطور بالمي</h1>
          <p className="subtitle">القصة التي بدأت بعطر…</p>
        </div>

        <div className="story-section">
          <h2 className="text-center text-black mb-6">رحلتنا</h2>
          <p className="story-text text-center md:px-10">
            قبل أكثر من ثلاثين عامًا، كانت هناك فكرة بسيطة تحركها شغف لا ينطفئ:
            أن نجعل عالم العطور في متناول الجميع، بجودة استثنائية ولمسة فاخرة
            من متجر صغير إلى شبكة تضم 
            <span className="highlight"> أكثر من 18 فرعًا </span> في أنحاء
            <span className="highlight"> المملكة العربية السعودية </span>، كبرت
            <span className="highlight"> بالمي </span> مع عملائها، ورحلتنا ما زالت
            تُكتب بنفحات من الإبداع والرقي.
          </p>
        </div>

        <div className="vision-mission">

          <div className="vision-card">
            <div className="flex items-center justify-end gap-1">
              <h3 className="card-title">رؤيتنا</h3>
              <span className="text-xl">🎯</span>
            </div>
            <p className="card-text">
              أن نكون الوجهة الأولى لعشاق العطور في المملكة، حيث يجد كل عميل
              عطره الذي يروي حكايته ويعكس شخصيته.
            </p>
          </div>

          <div className="mission-card">
            <div className="flex items-center justify-end gap-1">
              <h3 className="card-title">رسالتنا</h3>
              <span className="text-xl">🌟</span>
            </div>
            <p className="card-text">
              تقديم أرقى وأصلي العطور العالمية، مع تجربة تسوق استثنائية تدمج بين
              الفخامة، الجودة، والسعر المناسب.
            </p>
          </div>
        </div>

        <div className="features-section">
          <h2 className="text-center text-black">لماذا تختار بالمي؟</h2>
          <div className="features-grid">
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">خبرة تمتد لأكثر من 30 عامًا</span>
                في عالم العطور.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">شبكة فروع واسعة</span> تضم أكثر من
                18 فرعًا لتكون دائمًا بالقرب منك.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">أكثر من 500 ماركة عالمية</span> و
                <span className="highlight">15,000 منتج أصلي،</span> تحت سقف
                واحد.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">نقطة بيع معتمدة</span> لأشهر دور
                العطور العالمية.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">تنوع يناسب الجميع:</span> روائح
                كلاسيكية راقية، عطور شرقية أصيلة، ونفحات عصرية مبتكرة.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">أسعار مدروسة</span> دون التنازل عن
                الجودة.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight"> خدمة عملاء مميزة </span> تهتم بتجربتك
                قبل وأثناء وبعد الشراء.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight"> منتجات حصرية </span> لا تجدها إلا
                لدينا.
              </p>
            </div>
            <div className="feature-item">
              <p className="feature-text">
                <span className="highlight">تغليف فاخر</span> يجعل عطرك هدية
                مثالية لكل مناسبة.
              </p>
            </div>
          </div>
        </div>

        <div className="excellence-section">
          <h2 className="excellence-title">أسلوبنا في التميز</h2>
          <p style={{ fontSize: "1.1rem", marginBottom: "20px" }}>
            في بالمي، نحن لا نبيع عطرًا فقط، بل نصنع{" "}
            <strong>تجربة كاملة</strong>:
          </p>
          <div className="excellence-steps">
            <div className="step">
              <div className="step-icon">🎁</div>
              <p>
                وتنتهي <strong>بتغليف فاخر</strong> يحمل لمسة من حبنا للتفاصيل
              </p>
            </div>

            <div className="step">
              <div className="step-icon">👨‍💼</div>
              <p>
                مرورًا <strong>باستشارة متخصصة</strong> لمساعدتك في اختيار العطر
                المثالي
              </p>
            </div>
            <div className="step">
              <div className="step-icon">😊</div>
              <p>
                تبدأ من <strong>الاستقبال بابتسامة</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="promise-section mb-4">
          <h2 className="text-center text-black">وعدنا لك</h2>
          <p className="promise-text">
            منذ تأسيسنا وحتى اليوم، نحن هنا لمساعدتك في التعبير عن أسلوبك الفريد
            عبر عطور أصلية مختارة بعناية، مع خبرة تمتد لثلاثة عقود…
          </p>
          <div className="signature">احترافية وإتقان</div>
        </div>

      </div>
    </section>
  );
}
