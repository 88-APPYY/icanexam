// app.js
App({
  globalData: {
    start: '',
    isDarkMode: false,
    list: [{
        bank: 'java基础',
        questions: [{
            stem: '下列哪一种叙述是正确的',
            options: [{
                code: 'A',
                option: 'abstract修饰符可修饰字段、方法和类'
              },
              {
                code: 'B',
                option: '抽象方法的body部分必须用一对大括号包住'
              },
              {
                code: 'C',
                option: '声明抽象方法，大括号可有可无'
              },
              {
                code: 'D',
                option: '声明抽象方法不可写出大括号'
              }
            ],
            answer: ['D'],
            analysis: ''
          },
          {
            stem: '下列哪种说法是正确的',
            options: [{
                code: 'A',
                option: '实例方法可直接调用超类的实例方法'
              },
              {
                code: 'B',
                option: '实例方法可直接调用超类的类方法'
              },
              {
                code: 'C',
                option: '实例方法可直接调用其他类的实例方法'
              },
              {
                code: 'D',
                option: '实例方法可直接调用本类的类方法'
              }
            ],
            answer: ['D'],
            analysis: '实例方法不可以调用超类的实例方法，除非是public修饰'
          },
          {
            stem: '以public修饰的类如：public class Car{…} 则Car( )',
            options: [{
                code: 'A',
                option: '可被其它程序包中的类使用'
              },
              {
                code: 'B',
                option: '仅能被本程序包中的类使用'
              },
              {
                code: 'C',
                option: '不能被任意其它类使用'
              },
              {
                code: 'D',
                option: '不能被其它类继承'
              }
            ],
            answer: ['A'],
            analysis: 'public 可以被所有其他类所访问'
          },
          {
            stem: '下面哪些不是java的简单数据类型',
            options: [{
                code: 'A',
                option: 'short'
              },
              {
                code: 'B',
                option: 'Boolean'
              },
              {
                code: 'C',
                option: 'Double'
              },
              {
                code: 'D',
                option: 'float'
              }
            ],
            answer: ['B', 'C'],
            analysis: 'Java定义了8种基本数据类型：byte、short、int、long、char、float、double、boolean'
          },
          {
            stem: '不能用来修饰interface的有',
            options: [{
                code: 'A',
                option: 'private'
              },
              {
                code: 'B',
                option: 'public'
              },
              {
                code: 'C',
                option: 'protected'
              },
              {
                code: 'D',
                option: 'static'
              }
            ],
            answer: ['A', 'C'],
            analysis: '其中用static修饰方法时，需要带上方法体'
          }
        ]
      },
      {
        bank: '数据结构',
        questions: [{
            stem: '下列关于栈的叙述正确的是',
            options: [{
                code: 'A',
                option: '栈是非线性结构'
              },
              {
                code: 'B',
                option: '栈是一种树状结构'
              },
              {
                code: 'C',
                option: '栈具有先进先出的特征'
              },
              {
                code: 'D',
                option: '栈有后进先出的特征'
              }
            ],
            answer: ['D'],
            analysis: ''
          },
          {
            stem: '链表不具有的特点是',
            options: [{
                code: 'A',
                option: '不必事先估计存储空间'
              },
              {
                code: 'B',
                option: '可随机访问任一元素'
              },
              {
                code: 'C',
                option: '插入删除不需要移动元素'
              },
              {
                code: 'D',
                option: '所需空间与线性表长度成正比'
              }
            ],
            answer: ['B'],
            analysis: ''
          },
          {
            stem: '下列关于队列的叙述中正确的是',
            options: [{
                code: 'A',
                option: '在队列中只能插入数据'
              },
              {
                code: 'B',
                option: '在队列中只能删除数据'
              },
              {
                code: 'C',
                option: '队列是先进先出的线性表 '
              },
              {
                code: 'D',
                option: '队列是先进后出的线性表'
              }
            ],
            answer: ['C'],
            analysis: ''
          },
          {
            stem: '以下数据结构属于线性数据结构的是',
            options: [{
                code: 'A',
                option: '队列'
              },
              {
                code: 'B',
                option: '线性表'
              },
              {
                code: 'C',
                option: '二叉树'
              },
              {
                code: 'D',
                option: '栈'
              }
            ],
            answer: ['A', 'B', 'D'],
            analysis: '非线性结构包括：二维数组、多维数组、广义表、树、图'
          },
          {
            stem: '下列数据结构不具有记忆功能的是',
            options: [{
                code: 'A',
                option: '队列'
              },
              {
                code: 'B',
                option: '循环队列'
              },
              {
                code: 'C',
                option: '栈'
              },
              {
                code: 'D',
                option: '顺序表'
              }
            ],
            answer: ['A', 'B', 'D'],
            analysis: ''
          }
        ]
      },
      {
        bank: '计算机基础',
        questions: [{
            stem: '计算机主机是由CPU与下列哪种设备共同构成的',
            options: [{
                code: 'A',
                option: '控制器'
              },
              {
                code: 'B',
                option: '运算器'
              },
              {
                code: 'C',
                option: '输入、输出设备'
              },
              {
                code: 'D',
                option: '内存储器'
              }
            ],
            answer: ['D'],
            analysis: ''
          },
          {
            stem: '不同的计算机，其指令系统也不相同，这主要取决于',
            options: [{
                code: 'A',
                option: 'CPU'
              },
              {
                code: 'B',
                option: '操作系统'
              },
              {
                code: 'C',
                option: '程序设计语言'
              },
              {
                code: 'D',
                option: '系统的总体结构'
              }
            ],
            answer: ['A'],
            analysis: ''
          },
          {
            stem: '数据和程序存储在磁盘上的形式是',
            options: [{
                code: 'A',
                option: '集合'
              },
              {
                code: 'B',
                option: '文件'
              },
              {
                code: 'C',
                option: '目录'
              },
              {
                code: 'D',
                option: '记录'
              }
            ],
            answer: ['D'],
            analysis: ''
          },
          {
            stem: '一个完整的计算机系统包括',
            options: [{
                code: 'A',
                option: '硬件系统'
              },
              {
                code: 'B',
                option: '软件系统'
              },
              {
                code: 'C',
                option: '应用软件'
              },
              {
                code: 'D',
                option: '系统软件'
              }
            ],
            answer: ['A', 'B'],
            analysis: ''
          },
          {
            stem: '计算机能直接执行的指令包括两部分，它们是',
            options: [{
                code: 'A',
                option: '字符'
              },
              {
                code: 'B',
                option: '操作码'
              },
              {
                code: 'C',
                option: '操作数'
              },
              {
                code: 'D',
                option: 'ASCII码'
              }
            ],
            answer: ['B', 'C'],
            analysis: ''
          }
        ]
      },
      {
        bank: '毛泽东思想概论',
        questions: [{
            stem: '区别旧民主主义革命与新民主主义革命的根本标志是',
            options: [{
                code: 'A',
                option: '革命的指导思想不同'
              },
              {
                code: 'B',
                option: '革命的领导阶级不同'
              },
              {
                code: 'C',
                option: '革命的前途不同'
              },
              {
                code: 'D',
                option: '革命的对象不同'
              }
            ],
            answer: ['B'],
            analysis: ''
          },
          {
            stem: '社会主义的根本原则是',
            options: [{
                code: 'A',
                option: '不断发展生产，增加社会财富'
              },
              {
                code: 'B',
                option: '扩大改革开放，增强综合国力'
              },
              {
                code: 'C',
                option: '实行按劳分配，改善人民生活'
              },
              {
                code: 'D',
                option: '坚持以公有制为主体，实现共同富裕'
              }
            ],
            answer: ['D'],
            analysis: ''
          },
          {
            stem: '1979年，邓小平在中共中央召开的理论务虚会上讲话的中心内容是',
            options: [{
                code: 'A',
                option: '实践是检验真理的唯一标准'
              },
              {
                code: 'B',
                option: '实事求是地评价毛泽东的历史地位'
              },
              {
                code: 'C',
                option: '党和国家领导人制度的改革'
              },
              {
                code: 'D',
                option: '坚持四项基本原则'
              }
            ],
            answer: ['D'],
            analysis: ''
          },
          {
            stem: '全国人民代表大会是国家的',
            options: [{
                code: 'A',
                option: '最高权力机关'
              },
              {
                code: 'B',
                option: '最高行政机关'
              },
              {
                code: 'C',
                option: '最高立法机关'
              },
              {
                code: 'D',
                option: '最高领导机关'
              }
            ],
            answer: ['A', 'C'],
            analysis: ''
          },
          {
            stem: '20世纪80年代末90年初，世界格局发生的重大变动可以概括为',
            options: [{
                code: 'A',
                option: '旧的世界格局已经打破'
              },
              {
                code: 'B',
                option: '美国独霸世界的格局已经形成'
              },
              {
                code: 'C',
                option: '新的世界格局尚未形成'
              },
              {
                code: 'D',
                option: '世界处在新旧格局交替的动荡时期'
              }
            ],
            answer: ['A', 'C', 'D'],
            analysis: ''
          }
        ]
      }
    ]
  }
})